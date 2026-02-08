import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../index';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { authRateLimiterMiddleware } from '../middleware/rateLimiter';

const router = express.Router();

// Validation schemas
const registerSchema = z.object({
  companyName: z.string().min(2),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const inviteUserSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['ADMIN', 'MANAGER', 'FINANCE', 'EMPLOYEE']),
});

// Generate JWT token
const generateToken = (userId: string) => {
  const secret = process.env.JWT_SECRET || 'your-secret-key';
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

// Register company (first admin user)
router.post('/register', authRateLimiterMiddleware, asyncHandler(async (req, res) => {
  const { companyName, firstName, lastName, email, password, phone } = registerSchema.parse(req.body);

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new AppError('User with this email already exists', 400);
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 12);

  // Create company and admin user in transaction
  const result = await prisma.$transaction(async (tx) => {
    const company = await tx.company.create({
      data: {
        name: companyName,
        email: email,
        phone: phone,
      }
    });

    const user = await tx.user.create({
      data: {
        firstName,
        lastName,
        email,
        passwordHash,
        phone,
        role: 'ADMIN',
        companyId: company.id,
      }
    });

    return { company, user };
  });

  const token = generateToken(result.user.id);

  res.status(201).json({
    message: 'Company registered successfully',
    user: {
      id: result.user.id,
      firstName: result.user.firstName,
      lastName: result.user.lastName,
      email: result.user.email,
      role: result.user.role,
    },
    company: {
      id: result.company.id,
      name: result.company.name,
    },
    token
  });
}));

// Login
router.post('/login', authRateLimiterMiddleware, asyncHandler(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);

  // Find user with company
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      company: {
        select: {
          id: true,
          name: true,
          status: true,
        }
      }
    }
  });

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  // Check password
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  // Check if user and company are active
  if (user.status !== 'ACTIVE') {
    throw new AppError('Account is suspended', 401);
  }

  if (user.company.status !== 'ACTIVE') {
    throw new AppError('Company account is suspended', 401);
  }

  // Update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() }
  });

  const token = generateToken(user.id);

  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
    company: {
      id: user.company.id,
      name: user.company.name,
    },
    token
  });
}));

// Invite user to company
router.post('/invite', asyncHandler(async (req, res) => {
  // TODO: Add authentication middleware
  const { firstName, lastName, email, role } = inviteUserSchema.parse(req.body);

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new AppError('User with this email already exists', 400);
  }

  // Generate temporary password
  const tempPassword = Math.random().toString(36).slice(-8);
  const passwordHash = await bcrypt.hash(tempPassword, 12);

  // Create user
  const user = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      passwordHash,
      role,
      companyId: 'temp', // TODO: Get from authenticated user
    }
  });

  // TODO: Send email with temporary password

  res.status(201).json({
    message: 'User invited successfully',
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
    tempPassword // Remove in production, send via email
  });
}));

export default router;
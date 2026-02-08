import express from 'express';
import { z } from 'zod';
import { prisma } from '../index';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { authenticateToken, AuthRequest, requireManager } from '../middleware/auth';

const router = express.Router();

// All card routes require authentication
router.use(authenticateToken);

const createCardSchema = z.object({
  userId: z.string(),
  cardType: z.enum(['VIRTUAL', 'PHYSICAL']),
  spendingLimit: z.number().min(0),
  monthlyLimit: z.number().min(0).optional(),
  dailyLimit: z.number().min(0).optional(),
});

// Get all company cards
router.get('/', asyncHandler(async (req: AuthRequest, res) => {
  const cards = await prisma.card.findMany({
    where: { companyId: req.user!.companyId },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  res.json({
    cards: cards.map(card => ({
      ...card,
      cardNumber: card.cardNumber.slice(-4), // Only show last 4 digits
      userName: `${card.user.firstName} ${card.user.lastName}`,
      userEmail: card.user.email
    }))
  });
}));

// Create new card
router.post('/', requireManager, asyncHandler(async (req: AuthRequest, res) => {
  const { userId, cardType, spendingLimit, monthlyLimit, dailyLimit } = createCardSchema.parse(req.body);
  
  // Verify user belongs to same company
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      companyId: req.user!.companyId
    }
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // Generate mock card details (integrate with actual card provider later)
  const cardNumber = `**** **** **** ${Math.floor(1000 + Math.random() * 9000)}`;
  const expiryYear = new Date().getFullYear() + 3;
  const expiryMonth = 12;

  const card = await prisma.card.create({
    data: {
      cardNumber,
      cardholderName: `${user.firstName} ${user.lastName}`.toUpperCase(),
      expiryMonth,
      expiryYear,
      cardType,
      spendingLimit,
      monthlyLimit,
      dailyLimit,
      companyId: req.user!.companyId,
      userId
    },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true
        }
      }
    }
  });

  res.status(201).json({
    message: 'Card created successfully',
    card: {
      ...card,
      cardNumber: card.cardNumber.slice(-4),
      userName: `${card.user.firstName} ${card.user.lastName}`,
      userEmail: card.user.email
    }
  });
}));

// Update card limits
router.patch('/:cardId/limits', requireManager, asyncHandler(async (req: AuthRequest, res) => {
  const { cardId } = req.params;
  const { spendingLimit, monthlyLimit, dailyLimit } = z.object({
    spendingLimit: z.number().min(0).optional(),
    monthlyLimit: z.number().min(0).optional(),
    dailyLimit: z.number().min(0).optional(),
  }).parse(req.body);

  const card = await prisma.card.findFirst({
    where: {
      id: cardId,
      companyId: req.user!.companyId
    }
  });

  if (!card) {
    throw new AppError('Card not found', 404);
  }

  const updatedCard = await prisma.card.update({
    where: { id: cardId },
    data: {
      ...(spendingLimit !== undefined && { spendingLimit }),
      ...(monthlyLimit !== undefined && { monthlyLimit }),
      ...(dailyLimit !== undefined && { dailyLimit }),
    }
  });

  res.json({
    message: 'Card limits updated successfully',
    card: updatedCard
  });
}));

// Suspend/activate card
router.patch('/:cardId/status', requireManager, asyncHandler(async (req: AuthRequest, res) => {
  const { cardId } = req.params;
  const { status } = z.object({
    status: z.enum(['ACTIVE', 'SUSPENDED', 'CANCELLED'])
  }).parse(req.body);

  const card = await prisma.card.findFirst({
    where: {
      id: cardId,
      companyId: req.user!.companyId
    }
  });

  if (!card) {
    throw new AppError('Card not found', 404);
  }

  const updatedCard = await prisma.card.update({
    where: { id: cardId },
    data: { status }
  });

  res.json({
    message: `Card ${status.toLowerCase()} successfully`,
    card: updatedCard
  });
}));

export default router;
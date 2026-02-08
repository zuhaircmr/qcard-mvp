import express from 'express';
import { z } from 'zod';
import { prisma } from '../index';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

// All transaction routes require authentication
router.use(authenticateToken);

// Get transactions for company
router.get('/', asyncHandler(async (req: AuthRequest, res) => {
  const { page = '1', limit = '20', status, category, userId } = req.query;
  
  const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
  const take = parseInt(limit as string);
  
  const where: any = {
    companyId: req.user!.companyId,
    ...(status && { status }),
    ...(category && { category }),
    ...(userId && { userId })
  };

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true
          }
        },
        card: {
          select: {
            cardNumber: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take
    }),
    prisma.transaction.count({ where })
  ]);

  res.json({
    transactions: transactions.map(tx => ({
      ...tx,
      userName: `${tx.user.firstName} ${tx.user.lastName}`,
      cardNumber: tx.card.cardNumber.slice(-4)
    })),
    pagination: {
      page: parseInt(page as string),
      limit: take,
      total,
      pages: Math.ceil(total / take)
    }
  });
}));

// Get transaction by ID
router.get('/:transactionId', asyncHandler(async (req: AuthRequest, res) => {
  const { transactionId } = req.params;
  
  const transaction = await prisma.transaction.findFirst({
    where: {
      id: transactionId,
      companyId: req.user!.companyId
    },
    include: {
      user: true,
      card: true,
      receipts: true
    }
  });

  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  res.json({ transaction });
}));

// Update transaction category/notes
router.patch('/:transactionId', asyncHandler(async (req: AuthRequest, res) => {
  const { transactionId } = req.params;
  const { category, notes } = z.object({
    category: z.enum(['TRAVEL', 'MEALS', 'OFFICE_SUPPLIES', 'SOFTWARE', 'MARKETING', 'FUEL', 'ACCOMMODATION', 'ENTERTAINMENT', 'TRAINING', 'HEALTHCARE', 'OTHER']).optional(),
    notes: z.string().optional()
  }).parse(req.body);

  const transaction = await prisma.transaction.findFirst({
    where: {
      id: transactionId,
      companyId: req.user!.companyId
    }
  });

  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  const updatedTransaction = await prisma.transaction.update({
    where: { id: transactionId },
    data: {
      ...(category && { category }),
      ...(notes !== undefined && { notes })
    }
  });

  res.json({
    message: 'Transaction updated successfully',
    transaction: updatedTransaction
  });
}));

export default router;
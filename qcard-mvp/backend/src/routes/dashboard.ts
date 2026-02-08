import express from 'express';
import { prisma } from '../index';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

// All dashboard routes require authentication
router.use(authenticateToken);

// Dashboard overview
router.get('/overview', asyncHandler(async (req: AuthRequest, res) => {
  const companyId = req.user!.companyId;
  
  // Get current month start/end
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const [
    totalCards,
    activeCards, 
    totalUsers,
    monthlyTransactions,
    totalSpendThisMonth,
    recentTransactions
  ] = await Promise.all([
    // Total cards
    prisma.card.count({
      where: { companyId }
    }),
    
    // Active cards
    prisma.card.count({
      where: { 
        companyId,
        status: 'ACTIVE'
      }
    }),
    
    // Total users
    prisma.user.count({
      where: { companyId }
    }),
    
    // Monthly transactions
    prisma.transaction.count({
      where: {
        companyId,
        createdAt: {
          gte: monthStart,
          lte: monthEnd
        }
      }
    }),
    
    // Total spend this month
    prisma.transaction.aggregate({
      where: {
        companyId,
        type: 'DEBIT',
        status: 'COMPLETED',
        createdAt: {
          gte: monthStart,
          lte: monthEnd
        }
      },
      _sum: {
        amount: true
      }
    }),
    
    // Recent transactions
    prisma.transaction.findMany({
      where: { companyId },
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
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })
  ]);

  res.json({
    overview: {
      totalCards,
      activeCards,
      totalUsers,
      monthlyTransactions,
      totalSpendThisMonth: totalSpendThisMonth._sum.amount || 0
    },
    recentTransactions: recentTransactions.map(tx => ({
      id: tx.id,
      amount: tx.amount,
      currency: tx.currency,
      description: tx.description,
      merchantName: tx.merchantName,
      category: tx.category,
      status: tx.status,
      userName: `${tx.user.firstName} ${tx.user.lastName}`,
      cardNumber: tx.card.cardNumber.slice(-4),
      createdAt: tx.createdAt
    }))
  });
}));

// Spending analytics
router.get('/analytics/spending', asyncHandler(async (req: AuthRequest, res) => {
  const companyId = req.user!.companyId;
  
  // Get last 6 months data
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    
    const spending = await prisma.transaction.aggregate({
      where: {
        companyId,
        type: 'DEBIT',
        status: 'COMPLETED',
        createdAt: {
          gte: monthStart,
          lte: monthEnd
        }
      },
      _sum: {
        amount: true
      }
    });
    
    months.push({
      month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
      amount: spending._sum.amount || 0
    });
  }

  // Category breakdown for current month
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  const categorySpending = await prisma.transaction.groupBy({
    by: ['category'],
    where: {
      companyId,
      type: 'DEBIT',
      status: 'COMPLETED',
      createdAt: {
        gte: monthStart,
        lte: monthEnd
      }
    },
    _sum: {
      amount: true
    }
  });

  res.json({
    monthlyTrend: months,
    categoryBreakdown: categorySpending.map(cat => ({
      category: cat.category,
      amount: cat._sum.amount || 0
    }))
  });
}));

// User spending summary
router.get('/analytics/users', asyncHandler(async (req: AuthRequest, res) => {
  const companyId = req.user!.companyId;
  
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  const userSpending = await prisma.transaction.groupBy({
    by: ['userId'],
    where: {
      companyId,
      type: 'DEBIT',
      status: 'COMPLETED',
      createdAt: {
        gte: monthStart,
        lte: monthEnd
      }
    },
    _sum: {
      amount: true
    },
    _count: {
      id: true
    }
  });
  
  // Get user details
  const userDetails = await prisma.user.findMany({
    where: {
      companyId,
      id: {
        in: userSpending.map(u => u.userId)
      }
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true
    }
  });
  
  const userSpendingWithDetails = userSpending.map(spending => {
    const user = userDetails.find(u => u.id === spending.userId);
    return {
      userId: spending.userId,
      userName: user ? `${user.firstName} ${user.lastName}` : 'Unknown',
      email: user?.email || '',
      totalSpent: spending._sum.amount || 0,
      transactionCount: spending._count.id
    };
  });
  
  res.json({
    userSpending: userSpendingWithDetails.sort((a, b) => b.totalSpent - a.totalSpent)
  });
}));

export default router;
import express from 'express';
import { prisma } from '../index';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();
router.use(authenticateToken);

// Get company details
router.get('/profile', asyncHandler(async (req: AuthRequest, res) => {
  const company = await prisma.company.findUnique({
    where: { id: req.user!.companyId }
  });

  res.json({ company });
}));

export default router;
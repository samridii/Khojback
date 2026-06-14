import { Router } from 'express';
import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const artisans = await prisma.artisan.findMany({
      where: { isVerified: true },
      include: { user: { select: { name: true, avatarUrl: true } }, _count: { select: { workshops: true } } },
    });
    res.json({ success: true, data: artisans });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const artisan = await prisma.artisan.findUnique({
      where: { id: req.params.id },
      include: {
        user: { select: { name: true, avatarUrl: true, email: true } },
        workshops: { where: { isActive: true } },
      },
    });
    if (!artisan) throw new AppError('Artisan not found', 404);
    res.json({ success: true, data: artisan });
  } catch (err) { next(err); }
});

// Artisan updates own profile
router.put('/me', authenticate, requireRole('ARTISAN'), async (req, res, next) => {
  try {
    const { bio, location, speciality, craftTypes } = req.body;
    const artisan = await prisma.artisan.update({
      where: { userId: req.user!.userId },
      data: { bio, location, speciality, craftTypes },
    });
    res.json({ success: true, data: artisan });
  } catch (err) { next(err); }
});

export default router;
import { Router } from 'express';
import prisma from '../config/prisma';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
router.use(authenticate);

router.get('/profile', async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, name: true, email: true, avatarUrl: true, role: true, createdAt: true,
        artisan: { select: { id: true, bio: true, location: true, speciality: true, craftTypes: true, isVerified: true } },
        _count: { select: { bookings: true, collections: true, journeys: true, journals: true } },
      },
    });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
});

router.put('/profile', async (req, res, next) => {
  try {
    const { name, avatarUrl } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { name, avatarUrl },
      select: { id: true, name: true, email: true, avatarUrl: true, role: true },
    });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
});

export default router;
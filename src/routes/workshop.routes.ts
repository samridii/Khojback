import { Router } from 'express';
import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { createWorkshopSchema, updateWorkshopSchema } from '../validators/workshop.validator';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { search, region, tags } = req.query as Record<string, string>;
    const workshops = await prisma.workshop.findMany({
      where: {
        isActive: true,
        ...(search && { OR: [{ title: { contains: search, mode: 'insensitive' } }, { description: { contains: search, mode: 'insensitive' } }] }),
        ...(tags && { tags: { hasSome: tags.split(',') } }),
      },
      include: {
        artisan: { select: { id: true, speciality: true, location: true, isVerified: true, user: { select: { name: true, avatarUrl: true } } } },
        _count: { select: { bookings: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: workshops });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const workshop = await prisma.workshop.findUnique({
      where: { id: req.params.id },
      include: { artisan: { include: { user: { select: { name: true, avatarUrl: true, email: true } } } } },
    });
    if (!workshop) throw new AppError('Workshop not found', 404);
    res.json({ success: true, data: workshop });
  } catch (err) { next(err); }
});

router.post('/', authenticate, requireRole('ARTISAN', 'ADMIN'), validate(createWorkshopSchema), async (req, res, next) => {
  try {
    const artisan = await prisma.artisan.findUnique({ where: { userId: req.user!.userId } });
    if (!artisan) throw new AppError('Artisan profile not found', 404);
    const workshop = await prisma.workshop.create({ data: { ...req.body, artisanId: artisan.id } });
    res.status(201).json({ success: true, data: workshop });
  } catch (err) { next(err); }
});

router.put('/:id', authenticate, requireRole('ARTISAN', 'ADMIN'), validate(updateWorkshopSchema), async (req, res, next) => {
  try {
    const workshop = await prisma.workshop.findUnique({ where: { id: req.params.id }, include: { artisan: true } });
    if (!workshop) throw new AppError('Workshop not found', 404);
    if (workshop.artisan.userId !== req.user!.userId && req.user!.role !== 'ADMIN') throw new AppError('Access denied', 403);
    res.json({ success: true, data: await prisma.workshop.update({ where: { id: req.params.id }, data: req.body }) });
  } catch (err) { next(err); }
});

router.delete('/:id', authenticate, requireRole('ARTISAN', 'ADMIN'), async (req, res, next) => {
  try {
    const workshop = await prisma.workshop.findUnique({ where: { id: req.params.id }, include: { artisan: true } });
    if (!workshop) throw new AppError('Workshop not found', 404);
    if (workshop.artisan.userId !== req.user!.userId && req.user!.role !== 'ADMIN') throw new AppError('Access denied', 403);
    await prisma.workshop.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Workshop deleted' });
  } catch (err) { next(err); }
});

export default router;
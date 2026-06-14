// craft.routes.ts
import { Router } from 'express';
import { craftService } from '../services/content.service';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { search, region, tags } = req.query as Record<string, string>;
    res.json({ success: true, data: await craftService.getAll(search, region, tags) });
  } catch (err) { next(err); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    res.json({ success: true, data: await craftService.getBySlug(req.params.slug) });
  } catch (err) { next(err); }
});

router.post('/', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: await craftService.create(req.body) });
  } catch (err) { next(err); }
});

router.put('/:id', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    res.json({ success: true, data: await craftService.update(req.params.id, req.body) });
  } catch (err) { next(err); }
});

router.delete('/:id', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    await craftService.remove(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { next(err); }
});

export default router;
import { Router } from 'express';
import { journeyService } from '../services/journey-journal.service';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createJourneySchema, updateJourneySchema } from '../validators/user-content.validator';

const router = Router();
router.use(authenticate);

router.get('/', async (req, res, next) => {
  try { res.json({ success: true, data: await journeyService.getAll(req.user!.userId) }); }
  catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try { res.json({ success: true, data: await journeyService.getById(req.params.id, req.user!.userId) }); }
  catch (err) { next(err); }
});

router.post('/', validate(createJourneySchema), async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await journeyService.create(req.user!.userId, req.body) }); }
  catch (err) { next(err); }
});

router.put('/:id', validate(updateJourneySchema), async (req, res, next) => {
  try { res.json({ success: true, data: await journeyService.update(req.params.id, req.user!.userId, req.body) }); }
  catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try { await journeyService.remove(req.params.id, req.user!.userId); res.json({ success: true, message: 'Journey deleted' }); }
  catch (err) { next(err); }
});

export default router;
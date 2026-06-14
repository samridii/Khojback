import { Router } from 'express';
import { journalService } from '../services/journey-journal.service';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createJournalEntrySchema, updateJournalEntrySchema } from '../validators/user-content.validator';

const router = Router();
router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const { mood } = req.query as Record<string, string>;
    res.json({ success: true, data: await journalService.getAll(req.user!.userId, mood) });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try { res.json({ success: true, data: await journalService.getById(req.params.id, req.user!.userId) }); }
  catch (err) { next(err); }
});

router.post('/', validate(createJournalEntrySchema), async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await journalService.create(req.user!.userId, req.body) }); }
  catch (err) { next(err); }
});

router.put('/:id', validate(updateJournalEntrySchema), async (req, res, next) => {
  try { res.json({ success: true, data: await journalService.update(req.params.id, req.user!.userId, req.body) }); }
  catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try { await journalService.remove(req.params.id, req.user!.userId); res.json({ success: true, message: 'Entry deleted' }); }
  catch (err) { next(err); }
});

export default router;
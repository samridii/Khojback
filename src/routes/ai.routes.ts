import { Router } from 'express';
import { aiController } from '../controllers/ai.controller';
import { validate } from '../middleware/validate.middleware';
import { aiCompassSchema, aiJourneySchema } from '../validators/ai.validator';

const router = Router();

// AI endpoints are public — no auth required to use
// Saving results requires auth (handled on the frontend)
router.post('/compass', validate(aiCompassSchema), aiController.compass);
router.post('/journey', validate(aiJourneySchema), aiController.buildJourney);

export default router;
import { Request, Response, NextFunction } from 'express';
import { aiService } from '../services/ai.service';

export const aiController = {
  async compass(req: Request, res: Response, next: NextFunction) {
    try {
      const { query, moods } = req.body;
      const result = await aiService.runCulturalCompass(query, moods);
      res.json({ success: true, data: result });
    } catch (err) { next(err); }
  },

  async buildJourney(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await aiService.buildJourney(req.body);
      res.json({ success: true, data: result });
    } catch (err) { next(err); }
  },
};
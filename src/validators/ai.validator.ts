import { z } from 'zod';

export const aiCompassSchema = z.object({
  query: z.string().min(3, 'Query must be at least 3 characters').max(500),
  moods: z.array(z.string()).optional().default([]),
});

export const aiJourneySchema = z.object({
  durationDays: z.number().int().min(1).max(30),
  budget: z.enum(['budget', 'moderate', 'luxury']),
  startCity: z.string().min(1, 'Start city is required'),
  travelStyle: z.enum(['adventure', 'cultural', 'relaxed', 'spiritual', 'foodie']),
  interests: z.array(z.string()).min(1, 'Select at least one interest'),
  groupType: z.enum(['solo', 'couple', 'family', 'friends']),
  ethnicFocus: z.string().optional(),
});
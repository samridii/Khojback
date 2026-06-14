import { z } from 'zod';

export const createCollectionSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  description: z.string().max(500).optional(),
  coverImage: z.string().url().optional(),
  isPublic: z.boolean().optional().default(false),
});

export const updateCollectionSchema = createCollectionSchema.partial();

export const addSavedItemSchema = z.object({
  itemType: z.enum(['CRAFT', 'FOOD', 'FESTIVAL', 'COMMUNITY', 'ARTISAN', 'WORKSHOP', 'JOURNEY']),
  itemId: z.string().uuid('Invalid item ID'),
});

// Journey
export const createJourneySchema = z.object({
  title: z.string().min(1, 'Title is required').max(150),
  aiResult: z.any(),
  durationDays: z.number().int().min(1).max(30),
  startCity: z.string().min(1, 'Start city is required'),
  budget: z.string().optional(),
  travelStyle: z.string().optional(),
  isPublic: z.boolean().optional().default(false),
});

export const updateJourneySchema = createJourneySchema.partial();

// Journal
export const createJournalEntrySchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  content: z.string().min(1, 'Content is required'),
  imageUrls: z.array(z.string().url()).optional().default([]),
  mood: z.string().max(50).optional(),
  location: z.string().max(100).optional(),
  communityTags: z.array(z.string()).optional().default([]),
  entryDate: z.string().datetime('Invalid date format'),
});

export const updateJournalEntrySchema = createJournalEntrySchema.partial();
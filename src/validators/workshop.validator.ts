import { z } from 'zod';

export const createWorkshopSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().min(2, 'Location is required'),
  durationHours: z.number().int().min(1).max(24),
  maxParticipants: z.number().int().min(1).max(100),
  imageUrls: z.array(z.string().url()).optional().default([]),
  tags: z.array(z.string()).optional().default([]),
});

export const updateWorkshopSchema = createWorkshopSchema.partial();

export const createBookingSchema = z.object({
  workshopId: z.string().uuid('Invalid workshop ID'),
  preferredDate: z.string().datetime('Invalid date format'),
  participants: z.number().int().min(1).max(20),
  message: z.string().max(500).optional(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(['CONFIRMED', 'CANCELLED', 'COMPLETED']),
  artisanNote: z.string().max(500).optional(),
});
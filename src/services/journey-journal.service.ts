import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';

// ---- Journey ----
export const journeyService = {
  async getAll(userId: string) {
    return prisma.journey.findMany({
      where: { userId },
      select: { id: true, title: true, durationDays: true, startCity: true, isPublic: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getById(id: string, userId: string) {
    const journey = await prisma.journey.findUnique({ where: { id } });
    if (!journey) throw new AppError('Journey not found', 404);
    if (!journey.isPublic && journey.userId !== userId) throw new AppError('Access denied', 403);
    return journey;
  },

  async create(userId: string, data: any) {
    return prisma.journey.create({ data: { ...data, userId } });
  },

  async update(id: string, userId: string, data: any) {
    const journey = await prisma.journey.findUnique({ where: { id } });
    if (!journey) throw new AppError('Journey not found', 404);
    if (journey.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.journey.update({ where: { id }, data });
  },

  async remove(id: string, userId: string) {
    const journey = await prisma.journey.findUnique({ where: { id } });
    if (!journey) throw new AppError('Journey not found', 404);
    if (journey.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.journey.delete({ where: { id } });
  },
};

// ---- Journal ----
export const journalService = {
  async getAll(userId: string, mood?: string) {
    return prisma.journalEntry.findMany({
      where: { userId, ...(mood && { mood }) },
      select: { id: true, title: true, mood: true, location: true, imageUrls: true, entryDate: true, createdAt: true },
      orderBy: { entryDate: 'desc' },
    });
  },

  async getById(id: string, userId: string) {
    const entry = await prisma.journalEntry.findUnique({ where: { id } });
    if (!entry) throw new AppError('Journal entry not found', 404);
    if (entry.userId !== userId) throw new AppError('Access denied', 403);
    return entry;
  },

  async create(userId: string, data: any) {
    return prisma.journalEntry.create({ data: { ...data, userId, entryDate: new Date(data.entryDate) } });
  },

  async update(id: string, userId: string, data: any) {
    const entry = await prisma.journalEntry.findUnique({ where: { id } });
    if (!entry) throw new AppError('Journal entry not found', 404);
    if (entry.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.journalEntry.update({
      where: { id },
      data: { ...data, ...(data.entryDate && { entryDate: new Date(data.entryDate) }) },
    });
  },

  async remove(id: string, userId: string) {
    const entry = await prisma.journalEntry.findUnique({ where: { id } });
    if (!entry) throw new AppError('Journal entry not found', 404);
    if (entry.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.journalEntry.delete({ where: { id } });
  },
};
import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';

export const collectionService = {
  async getUserCollections(userId: string) {
    return prisma.collection.findMany({
      where: { userId },
      include: { _count: { select: { items: true } } },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getById(id: string, userId: string) {
    const collection = await prisma.collection.findUnique({
      where: { id },
      include: { items: { orderBy: { savedAt: 'desc' } } },
    });

    if (!collection) throw new AppError('Collection not found', 404);
    if (!collection.isPublic && collection.userId !== userId) {
      throw new AppError('Access denied', 403);
    }
    return collection;
  },

  async create(userId: string, data: any) {
    return prisma.collection.create({ data: { ...data, userId } });
  },

  async update(id: string, userId: string, data: any) {
    const collection = await prisma.collection.findUnique({ where: { id } });
    if (!collection) throw new AppError('Collection not found', 404);
    if (collection.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.collection.update({ where: { id }, data });
  },

  async remove(id: string, userId: string) {
    const collection = await prisma.collection.findUnique({ where: { id } });
    if (!collection) throw new AppError('Collection not found', 404);
    if (collection.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.collection.delete({ where: { id } });
  },

  async addItem(collectionId: string, userId: string, itemType: any, itemId: string) {
    const collection = await prisma.collection.findUnique({ where: { id: collectionId } });
    if (!collection) throw new AppError('Collection not found', 404);
    if (collection.userId !== userId) throw new AppError('Access denied', 403);

    return prisma.savedItem.create({
      data: { collectionId, itemType, itemId },
    });
  },

  async removeItem(collectionId: string, itemId: string, userId: string) {
    const collection = await prisma.collection.findUnique({ where: { id: collectionId } });
    if (!collection) throw new AppError('Collection not found', 404);
    if (collection.userId !== userId) throw new AppError('Access denied', 403);
    return prisma.savedItem.delete({ where: { id: itemId } });
  },
};
import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';

// Reusable list query with search + filter
const buildListQuery = (search?: string, region?: string, tags?: string) => ({
  where: {
    ...(search && {
      OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { description: { contains: search, mode: 'insensitive' as const } },
      ],
    }),
    ...(region && { region: { equals: region, mode: 'insensitive' as const } }),
    ...(tags && { tags: { hasSome: tags.split(',') } }),
  },
});

export const craftService = {
  async getAll(search?: string, region?: string, tags?: string) {
    return prisma.craft.findMany({ ...buildListQuery(search, region, tags), orderBy: { name: 'asc' } });
  },
  async getBySlug(slug: string) {
    const craft = await prisma.craft.findUnique({ where: { slug } });
    if (!craft) throw new AppError('Craft not found', 404);
    return craft;
  },
  async create(data: any) { return prisma.craft.create({ data }); },
  async update(id: string, data: any) { return prisma.craft.update({ where: { id }, data }); },
  async remove(id: string) { return prisma.craft.delete({ where: { id } }); },
};

export const foodService = {
  async getAll(search?: string, region?: string, tags?: string) {
    return prisma.food.findMany({ ...buildListQuery(search, region, tags), orderBy: { name: 'asc' } });
  },
  async getBySlug(slug: string) {
    const food = await prisma.food.findUnique({ where: { slug } });
    if (!food) throw new AppError('Food not found', 404);
    return food;
  },
  async create(data: any) { return prisma.food.create({ data }); },
  async update(id: string, data: any) { return prisma.food.update({ where: { id }, data }); },
  async remove(id: string) { return prisma.food.delete({ where: { id } }); },
};

export const festivalService = {
  async getAll(search?: string, region?: string) {
    return prisma.festival.findMany({ ...buildListQuery(search, region), orderBy: { name: 'asc' } });
  },
  async getBySlug(slug: string) {
    const festival = await prisma.festival.findUnique({ where: { slug } });
    if (!festival) throw new AppError('Festival not found', 404);
    return festival;
  },
  async create(data: any) { return prisma.festival.create({ data }); },
  async update(id: string, data: any) { return prisma.festival.update({ where: { id }, data }); },
  async remove(id: string) { return prisma.festival.delete({ where: { id } }); },
};

export const communityService = {
  async getAll(search?: string, region?: string) {
    return prisma.community.findMany({ ...buildListQuery(search, region), orderBy: { name: 'asc' } });
  },
  async getBySlug(slug: string) {
    const community = await prisma.community.findUnique({ where: { slug } });
    if (!community) throw new AppError('Community not found', 404);
    return community;
  },
  async create(data: any) { return prisma.community.create({ data }); },
  async update(id: string, data: any) { return prisma.community.update({ where: { id }, data }); },
  async remove(id: string) { return prisma.community.delete({ where: { id } }); },
};

export const musicService = {
  async getAll(search?: string, region?: string) {
    return prisma.music.findMany({ ...buildListQuery(search, region), orderBy: { name: 'asc' } });
  },
  async getBySlug(slug: string) {
    const music = await prisma.music.findUnique({ where: { slug } });
    if (!music) throw new AppError('Music not found', 404);
    return music;
  },
  async create(data: any) { return prisma.music.create({ data }); },
  async update(id: string, data: any) { return prisma.music.update({ where: { id }, data }); },
  async remove(id: string) { return prisma.music.delete({ where: { id } }); },
};
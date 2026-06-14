import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';

export const bookingService = {
  async createBooking(
    userId: string,
    workshopId: string,
    preferredDate: string,
    participants: number,
    message?: string
  ) {
    const workshop = await prisma.workshop.findUnique({
      where: { id: workshopId },
      include: { artisan: true },
    });

    if (!workshop) throw new AppError('Workshop not found', 404);
    if (!workshop.isActive) throw new AppError('This workshop is not currently available', 400);
    if (participants > workshop.maxParticipants) {
      throw new AppError(`Maximum ${workshop.maxParticipants} participants allowed`, 400);
    }

    // Prevent booking own workshop
    if (workshop.artisan.userId === userId) {
      throw new AppError('You cannot book your own workshop', 400);
    }

    return prisma.booking.create({
      data: {
        userId,
        workshopId,
        preferredDate: new Date(preferredDate),
        participants,
        message,
        status: 'PENDING',
      },
      include: {
        workshop: { select: { title: true, location: true, artisan: { select: { userId: true } } } },
      },
    });
  },

  async getUserBookings(userId: string) {
    return prisma.booking.findMany({
      where: { userId },
      include: {
        workshop: {
          select: {
            title: true,
            location: true,
            durationHours: true,
            imageUrls: true,
            artisan: { select: { id: true, speciality: true, user: { select: { name: true } } } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getBookingById(id: string, userId: string) {
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        workshop: {
          include: { artisan: { include: { user: { select: { name: true, email: true } } } } },
        },
      },
    });

    if (!booking) throw new AppError('Booking not found', 404);

    // Allow user who made it OR the artisan who owns the workshop
    const isOwner = booking.userId === userId;
    const isArtisan = booking.workshop.artisan.userId === userId;
    if (!isOwner && !isArtisan) throw new AppError('Access denied', 403);

    return booking;
  },

  // Artisan: get all bookings for their workshops
  async getArtisanBookings(userId: string) {
    const artisan = await prisma.artisan.findUnique({ where: { userId } });
    if (!artisan) throw new AppError('Artisan profile not found', 404);

    return prisma.booking.findMany({
      where: { workshop: { artisanId: artisan.id } },
      include: {
        workshop: { select: { title: true } },
        user: { select: { name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async updateBookingStatus(
    bookingId: string,
    artisanUserId: string,
    status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED',
    artisanNote?: string
  ) {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { workshop: { include: { artisan: true } } },
    });

    if (!booking) throw new AppError('Booking not found', 404);
    if (booking.workshop.artisan.userId !== artisanUserId) {
      throw new AppError('You can only manage your own workshop bookings', 403);
    }
    if (booking.status === 'COMPLETED' || booking.status === 'CANCELLED') {
      throw new AppError('Cannot update a completed or cancelled booking', 400);
    }

    return prisma.booking.update({
      where: { id: bookingId },
      data: { status, artisanNote },
    });
  },

  async cancelBooking(bookingId: string, userId: string) {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

    if (!booking) throw new AppError('Booking not found', 404);
    if (booking.userId !== userId) throw new AppError('Access denied', 403);
    if (booking.status !== 'PENDING') {
      throw new AppError('Only pending bookings can be cancelled', 400);
    }

    return prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'CANCELLED' },
    });
  },
};
import { Request, Response, NextFunction } from 'express';
import { bookingService } from '../services/booking.service';

export const bookingController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { workshopId, preferredDate, participants, message } = req.body;
      const booking = await bookingService.createBooking(
        req.user!.userId, workshopId, preferredDate, participants, message
      );
      res.status(201).json({ success: true, data: booking });
    } catch (err) { next(err); }
  },

  async getMyBookings(req: Request, res: Response, next: NextFunction) {
    try {
      const bookings = await bookingService.getUserBookings(req.user!.userId);
      res.json({ success: true, data: bookings });
    } catch (err) { next(err); }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.getBookingById(req.params.id, req.user!.userId);
      res.json({ success: true, data: booking });
    } catch (err) { next(err); }
  },

  async getArtisanBookings(req: Request, res: Response, next: NextFunction) {
    try {
      const bookings = await bookingService.getArtisanBookings(req.user!.userId);
      res.json({ success: true, data: bookings });
    } catch (err) { next(err); }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, artisanNote } = req.body;
      const booking = await bookingService.updateBookingStatus(
        req.params.id, req.user!.userId, status, artisanNote
      );
      res.json({ success: true, data: booking });
    } catch (err) { next(err); }
  },

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.cancelBooking(req.params.id, req.user!.userId);
      res.json({ success: true, data: booking });
    } catch (err) { next(err); }
  },
};
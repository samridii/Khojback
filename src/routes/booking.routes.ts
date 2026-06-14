import { Router } from 'express';
import { bookingController } from '../controllers/booking.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { createBookingSchema, updateBookingStatusSchema } from '../validators/workshop.validator';

const router = Router();

router.use(authenticate);

router.post('/', validate(createBookingSchema), bookingController.create);
router.get('/my', bookingController.getMyBookings);
router.get('/artisan', requireRole('ARTISAN'), bookingController.getArtisanBookings);
router.get('/:id', bookingController.getById);
router.patch('/:id/status', requireRole('ARTISAN'), validate(updateBookingStatusSchema), bookingController.updateStatus);
router.patch('/:id/cancel', bookingController.cancel);

export default router;
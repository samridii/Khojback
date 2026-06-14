import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler } from './middleware/error.middleware';

// Routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import craftRoutes from './routes/craft.routes';
import foodRoutes from './routes/food.routes';
import festivalRoutes from './routes/festival.routes';
import communityRoutes from './routes/community.routes';
import musicRoutes from './routes/music.routes';
import artisanRoutes from './routes/artisan.routes';
import workshopRoutes from './routes/workshop.routes';
import bookingRoutes from './routes/booking.routes';
import collectionRoutes from './routes/collection.routes';
import journeyRoutes from './routes/journey.routes';
import journalRoutes from './routes/journal.routes';
import aiRoutes from './routes/ai.routes';
import adminRoutes from './routes/admin.routes';

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok', project: 'KHOJ' }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/crafts', craftRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/festivals', festivalRoutes);
app.use('/api/communities', communityRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/artisans', artisanRoutes);
app.use('/api/workshops', workshopRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/collections', collectionRoutes);
app.use('/api/journeys', journeyRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);

// Global error handler — must be last
app.use(errorHandler);

export default app;
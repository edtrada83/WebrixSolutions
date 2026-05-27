import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'express-async-errors';

import authRoutes from './routes/auth';
import bookingRoutes from './routes/booking';
import contactRoutes from './routes/contact';
import adminRoutes from './routes/admin';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', service: 'Webrix Solutions API' });
});

app.use(errorHandler);

export default app;

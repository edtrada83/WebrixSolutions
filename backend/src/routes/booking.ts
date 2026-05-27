import { Router } from 'express';
import Stripe from 'stripe';
import { query } from '../db';
import { config } from '../config';
import { AuthRequest, verifyToken } from '../middleware/auth';
import { sendBookingEmail, sendAdminNotificationEmail } from '../utils/email';
import { createZoomMeeting } from '../utils/zoom';

const router = Router();
const stripe = new Stripe(config.stripeSecretKey, { apiVersion: '2022-11-15' });

router.get('/services', async (req, res) => {
  const items = await query('SELECT * FROM services ORDER BY position ASC');
  res.json({ services: items.rows });
});

router.post('/checkout', verifyToken, async (req: AuthRequest, res) => {
  const { serviceId, date, time, notes } = req.body;
  const serviceResult = await query('SELECT * FROM services WHERE id = $1', [serviceId]);
  const service = serviceResult.rows[0];

  if (!service) {
    return res.status(404).json({ message: 'Service not found' });
  }

  const amount = Math.max(Math.round(service.price * 0.3 * 100), 500); // deposit
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: `Deposit for ${service.name}`,
            description: service.description,
          },
          unit_amount: amount,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${config.frontendUrl}/booking?success=true`,
    cancel_url: `${config.frontendUrl}/booking?canceled=true`,
    metadata: {
      serviceId: service.id,
      date,
      time,
      notes: notes || '',
      userId: req.user?.id || '',
    },
  });

  res.json({ sessionId: session.id, url: session.url });
});

router.post('/confirm', verifyToken, async (req: AuthRequest, res) => {
  const { serviceId, date, time, notes, paymentIntentId } = req.body;
  const serviceResult = await query('SELECT * FROM services WHERE id = $1', [serviceId]);
  const service = serviceResult.rows[0];

  const zoomLink = await createZoomMeeting({ topic: `Consultation: ${service.name}`, startDate: date, startTime: time });

  const booking = await query(
    'INSERT INTO bookings(user_id, service_id, date, time, notes, status, payment_intent_id, zoom_link, created_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,NOW()) RETURNING *',
    [req.user?.id, serviceId, date, time, notes ?? '', 'confirmed', paymentIntentId ?? null, zoomLink],
  );

  const bookingRecord = booking.rows[0];
  await sendBookingEmail(req.user?.email || '', {
    name: req.user?.email || 'Customer',
    serviceName: service.name,
    date,
    time,
    zoomLink,
    notes,
  });
  await sendAdminNotificationEmail({
    subject: 'New booking created',
    html: `<p>A new booking for <strong>${service.name}</strong> was created by ${req.user?.email}.</p><p>Date: ${date}</p><p>Time: ${time}</p><p>Zoom Link: ${zoomLink}</p>`,
  });

  res.json({ booking: bookingRecord });
});

router.get('/', verifyToken, async (req: AuthRequest, res) => {
  const bookings = await query(
    'SELECT b.*, s.name as service_name FROM bookings b JOIN services s ON b.service_id = s.id WHERE b.user_id = $1 ORDER BY b.created_at DESC',
    [req.user?.id],
  );
  res.json({ bookings: bookings.rows });
});

export default router;

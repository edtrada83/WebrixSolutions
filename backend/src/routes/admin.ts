import { Router } from 'express';
import { requireAdmin, verifyToken, AuthRequest } from '../middleware/auth';
import { query } from '../db';

const router = Router();

router.use(verifyToken, requireAdmin);

router.get('/dashboard', async (req, res) => {
  const [bookings, messages, users, payments, projects] = await Promise.all([
    query('SELECT b.*, s.name as service_name, u.email as customer_email FROM bookings b JOIN services s ON b.service_id = s.id JOIN users u ON b.user_id = u.id ORDER BY b.created_at DESC'),
    query('SELECT * FROM messages ORDER BY created_at DESC LIMIT 50'),
    query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 50'),
    query('SELECT * FROM payments ORDER BY created_at DESC LIMIT 50'),
    query('SELECT * FROM portfolio_projects ORDER BY created_at DESC'),
  ]);

  res.json({ bookings: bookings.rows, messages: messages.rows, users: users.rows, payments: payments.rows, projects: projects.rows });
});

router.post('/services', async (req: AuthRequest, res) => {
  const { name, description, price, estimate, features } = req.body;
  const result = await query(
    'INSERT INTO services(name, description, price, estimate, features, position, created_at) VALUES($1, $2, $3, $4, $5, (SELECT COALESCE(MAX(position), 0) + 1 FROM services), NOW()) RETURNING *',
    [name, description, price, estimate, features,],
  );
  res.json({ service: result.rows[0] });
});

router.post('/portfolio', async (req, res) => {
  const { title, summary, techStack, link, imageUrl } = req.body;
  const result = await query(
    'INSERT INTO portfolio_projects(title, summary, tech_stack, link, image_url, created_at) VALUES($1, $2, $3, $4, $5, NOW()) RETURNING *',
    [title, summary, techStack, link, imageUrl],
  );
  res.json({ project: result.rows[0] });
});

export default router;

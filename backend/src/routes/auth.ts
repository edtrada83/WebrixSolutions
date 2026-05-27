import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../db';
import { config } from '../config';

const router = Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rows.length) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const result = await query(
    'INSERT INTO users(name, email, password_hash, role, created_at) VALUES($1, $2, $3, $4, NOW()) RETURNING id, name, email, role',
    [name, email, hashedPassword, 'customer'],
  );

  const user = result.rows[0];
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwtSecret, {
    expiresIn: '7d',
  });

  res.json({ user, token });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await query('SELECT id, name, email, password_hash, role FROM users WHERE email = $1', [email]);
  const user = result.rows[0];

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const matched = await bcrypt.compare(password, user.password_hash);
  if (!matched) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwtSecret, {
    expiresIn: '7d',
  });

  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
});

export default router;

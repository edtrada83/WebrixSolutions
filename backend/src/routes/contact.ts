import { Router } from 'express';
import { sendContactEmail } from '../utils/email';
import { query } from '../db';

const router = Router();

router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;

  await query(
    'INSERT INTO messages(name, email, phone, message, created_at) VALUES($1, $2, $3, $4, NOW())',
    [name, email, phone, message],
  );

  await sendContactEmail({ name, email, phone, message });
  res.json({ message: 'Your request has been sent. We will follow up shortly.' });
});

export default router;

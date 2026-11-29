import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../config/database.js';

const router = Router();

const allowedServices = [
  'Production rate optimization',
  'Quality assurance',
  'Process improvement',
  'Team leadership & coaching',
  'Production planning & operational excellence',
  'Other',
];

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(254).transform((value) => value.toLowerCase()),
  company: z.string().trim().max(120).optional().default(''),
  service: z.enum(allowedServices, { error: 'Please select a consultancy area' }),
  message: z.string().trim().min(20, 'Please provide at least 20 characters').max(2000),
});

router.post('/contact', async (req, res) => {
  // Honeypot field: genuine visitors never see or complete this input.
  if (typeof req.body?.website === 'string' && req.body.website.trim() !== '') {
    return res.status(202).json({ message: 'Thank you. Your enquiry has been received.' });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.issues.map((issue) => ({
      field: String(issue.path[0] ?? 'form'),
      message: issue.message,
    }));
    return res.status(400).json({
      error: 'Please review the form and correct the highlighted information.',
      fields: fieldErrors,
    });
  }

  const { name, email, company, service, message } = parsed.data;

  try {
    // Parameterized SQL keeps user input separate from the SQL statement.
    await pool.query(
      `INSERT INTO contact_inquiries (name, email, company, service, message)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, company, service, message],
    );

    return res.status(201).json({
      message: 'Thank you. Your enquiry has been received.',
    });
  } catch (error) {
    console.error('Unable to save contact enquiry:', error.message);
    return res.status(500).json({
      error: 'We could not save your enquiry right now. Please try again shortly.',
    });
  }
});

export default router;

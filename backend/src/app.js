import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { env } from './config/env.js';
import healthRoutes from './routes/health.routes.js';
import contactRoutes from './routes/contact.routes.js';

export function createApp() {
  const app = express();
  const allowedOrigins = env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean);

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      // Requests from tools such as curl or local health checks may have no Origin header.
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS'));
    },
  }));
  app.use(express.json({ limit: '10kb' }));

  app.use('/api', healthRoutes);

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many enquiries from this connection. Please try again later.' },
  });

  app.use('/api', contactLimiter, contactRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'The requested API endpoint was not found.' });
  });

  // Centralized error handler. Express 5 forwards rejected async handlers here.
  app.use((error, _req, res, _next) => {
    if (error?.type === 'entity.too.large') {
      return res.status(413).json({ error: 'The submitted data is too large.' });
    }
    if (error?.message === 'Origin is not allowed by CORS') {
      return res.status(403).json({ error: 'This website origin is not allowed.' });
    }
    console.error('Unhandled API error:', error?.message ?? 'Unknown error');
    return res.status(500).json({ error: 'An unexpected server error occurred.' });
  });

  return app;
}

import { Router } from 'express';
import { pool } from '../config/database.js';

const router = Router();

// Liveness: confirms that the API process is running.
router.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'manufacturing-consulting-api' });
});

// Readiness: confirms that the API can reach its database.
router.get('/ready', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ready', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'not_ready', database: 'unavailable' });
  }
});

export default router;

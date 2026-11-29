import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  // For hosted PostgreSQL, configure SSL according to the provider's instructions.
});

pool.on('error', (error) => {
  // Do not log request payloads or customer contact details.
  console.error('Unexpected PostgreSQL pool error:', error.message);
});

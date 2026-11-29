import { createApp } from './app.js';
import { env } from './config/env.js';
import { pool } from './config/database.js';

const app = createApp();
const server = app.listen(env.PORT, () => {
  console.log(`API listening on port ${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
});

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });

  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

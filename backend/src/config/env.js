// import dotenv from 'dotenv';
// import { z } from 'zod';

// dotenv.config();

// const envSchema = z.object({
//   NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
//   PORT: z.coerce.number().int().min(1).max(65535).default(4000),
//   CLIENT_ORIGIN: z.string().default('http://127.0.0.1:5173'),
//   DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
// });

// const parsed = envSchema.safeParse(process.env);

// if (!parsed.success) {
//   console.error('Invalid backend environment configuration:');
//   for (const issue of parsed.error.issues) {
//     console.error(`- ${issue.path.join('.')}: ${issue.message}`);
//   }
//   process.exit(1);
// }

// export const env = parsed.data;

import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

// Always load the .env file from the backend folder.
const envPath = fileURLToPath(
  new URL('../../.env', import.meta.url)
);

dotenv.config({ path: envPath });

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(4000),

  CLIENT_ORIGIN: z
    .string()
    .default('http://127.0.0.1:5173'),

  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid backend environment configuration:');

  for (const issue of parsed.error.issues) {
    console.error(
      `- ${issue.path.join('.')}: ${issue.message}`
    );
  }

  process.exit(1);
}

export const env = parsed.data;
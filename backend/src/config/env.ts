import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum([
    'development',
    'production',
    'test'
  ]).default('development'),

  PORT: z.coerce.number().default(3000),

  FRONTEND_URL: z.string()
    .url()
    .default('http://localhost:5173'),

  SUPABASE_URL: z.string()
    .url()
    .optional()
    .or(z.literal('')),

  SUPABASE_SERVICE_ROLE_KEY: z.string()
    .optional()
    .or(z.literal('')),

  TELEGRAM_BOT_TOKEN: z.string().optional(),
  TELEGRAM_BOT_USERNAME: z.string().optional(),

  SESSION_SECRET: z.string().optional()
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('Помилка конфігурації сервера:');
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;

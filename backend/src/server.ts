import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

import { env } from './config/env.js';
import { supabase } from './config/supabase.js';

const app = express();

app.disable('x-powered-by');

app.use(helmet());

app.use(cors({
  origin: env.FRONTEND_URL,
  credentials: true
}));

app.use(express.json({ limit: '1mb' }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false
}));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'DBR CHERNIHIV RP',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health/database', async (_req, res) => {
  if (!supabase) {
    return res.status(503).json({
      status: 'not_connected',
      message: 'Supabase не налаштований'
    });
  }

  const { error } = await supabase
    .from('profiles')
    .select('id')
    .limit(1);

  if (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Помилка підключення до бази даних'
    });
  }

  return res.json({
    status: 'connected',
    database: 'Supabase',
    message: 'Підключення успішне'
  });
});

app.get('/api', (_req, res) => {
  res.json({
    name: 'DBR CHERNIHIV RP API',
    version: '1.0.0'
  });
});

app.use((_req, res) => {
  res.status(404).json({
    error: 'Маршрут не знайдено'
  });
});

app.listen(env.PORT, '0.0.0.0', () => {
  console.log(`DBR server started on port ${env.PORT}`);
});

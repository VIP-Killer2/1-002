
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.disable('x-powered-by');

app.use(helmet());

app.use(cors({
  origin: FRONTEND_URL,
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

app.get('/api', (_req, res) => {
  res.json({
    name: 'DBR CHERNIHIV RP API',
    version: '1.0.0',
    message: 'Сервер працює'
  });
});

app.use((_req, res) => {
  res.status(404).json({
    error: 'Маршрут не знайдено'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`DBR server started on port ${PORT}`);
});

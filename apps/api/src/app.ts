import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { apiRateLimiter } from './middlewares/rateLimiter';
import { errorHandler } from './middlewares/errorHandler';
import { config } from './config';
import authRoutes from './routes/auth';
import dealsRoutes from './routes/deals';

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(helmet());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan('dev'));
  app.use('/uploads', express.static(config.uploadDir));
  app.use(apiRateLimiter);

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.use('/api/auth', authRoutes);
  app.use('/api/deals', dealsRoutes);
  // TODO: add more routes: users, merchants, orders, payments, reviews, search, uploads, admin

  app.use(errorHandler);

  return app;
}

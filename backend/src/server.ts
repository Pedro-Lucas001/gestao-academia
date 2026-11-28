import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { AppError, errorHandler } from './middlewares/errorHandler.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { lgpdRouter } from './modules/lgpd/lgpd.routes.js';

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        env.corsOrigins.includes('*') ||
        env.corsOrigins.includes(origin.replace(/\/$/, ''))
      ) {
        callback(null, true);
        return;
      }
      callback(new AppError(403, 'Origem não permitida pela política CORS.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
app.use(express.json({ limit: '1mb' }));

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      'Muitas tentativas de autenticação. Aguarde 15 minutos e tente novamente.',
  },
});

const lgpdRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Limite de requisições LGPD atingido. Tente novamente em instantes.',
  },
});

app.get(['/health', '/api/health'], (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ironfit-backend',
    lgpdCompliant: true,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRateLimiter, authRouter);
app.use('/api/lgpd', lgpdRateLimiter, lgpdRouter);

app.use(errorHandler);

if (!env.isServerless) {
  app.listen(env.port, () => {
    console.log(`IronFit API rodando na porta ${env.port}`);
  });
}

export { app };
export default app;

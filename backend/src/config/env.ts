function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/$/, '');
  if (!trimmed || trimmed === '*') {
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

const nodeEnv = process.env.NODE_ENV ?? 'development';

const configuredOrigins = [process.env.FRONTEND_URL, process.env.CORS_ORIGIN]
  .filter(Boolean)
  .join(',')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const defaultDevOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];

const corsOrigins = Array.from(
  new Set(
    configuredOrigins.length > 0
      ? nodeEnv !== 'production'
        ? [...configuredOrigins, ...defaultDevOrigins]
        : configuredOrigins
      : defaultDevOrigins,
  ),
);

export const env = {
  nodeEnv,
  port: Number(process.env.PORT ?? 3333),
  isServerless: Boolean(
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME,
  ),
  corsOrigins,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
};

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      'JWT_SECRET não configurado ou muito curto (mínimo de 16 caracteres).',
    );
  }
  return secret;
}

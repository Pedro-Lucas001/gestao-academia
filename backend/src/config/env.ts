const rawOrigins = [process.env.FRONTEND_URL, process.env.CORS_ORIGIN]
  .filter(Boolean)
  .join(',');

const corsOrigins = Array.from(
  new Set(
    (rawOrigins || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim().replace(/\/$/, ''))
      .filter(Boolean),
  ),
);

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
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

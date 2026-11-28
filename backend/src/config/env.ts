const rawOrigins = process.env.CORS_ORIGIN ?? 'http://localhost:5173';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3333),
  corsOrigins: rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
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

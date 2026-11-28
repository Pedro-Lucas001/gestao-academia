import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../../config/prisma.js';
import { env, getJwtSecret } from '../../config/env.js';
import { authenticate } from '../../middlewares/auth.js';
import { AppError } from '../../middlewares/errorHandler.js';

const router = Router();

const BCRYPT_SALT_ROUNDS = 12;

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Nome deve ter pelo menos 2 caracteres.')
    .max(120, 'Nome muito longo.'),
  email: z.string().trim().toLowerCase().email('E-mail inválido.'),
  password: z
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres.')
    .max(128, 'A senha excede o limite permitido.'),
  termsAccepted: z.literal(true, {
    errorMap: () => ({
      message: 'É obrigatório aceitar os Termos de Uso.',
    }),
  }),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({
      message: 'É obrigatório aceitar a Política de Privacidade.',
    }),
  }),
  healthDataConsent: z.literal(true, {
    errorMap: () => ({
      message:
        'É obrigatório consentir explicitamente com o tratamento de dados sensíveis de saúde (Art. 11 da LGPD).',
    }),
  }),
  termsVersion: z.string().trim().min(1).max(20).default('1.0'),
  privacyVersion: z.string().trim().min(1).max(20).default('1.0'),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('E-mail inválido.'),
  password: z.string().min(1, 'Informe sua senha.'),
});

const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  sex: true,
  age: true,
  heightCm: true,
  weightKg: true,
  activityLevel: true,
  goal: true,
  createdAt: true,
  updatedAt: true,
} as const;

function signAuthToken(userId: string): string {
  const options: SignOptions = {
    subject: userId,
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  };
  return jwt.sign({}, getJwtSecret(), options);
}

router.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);

    const existing = await prisma.user.findUnique({
      where: { email: data.email },
      select: { id: true },
    });

    if (existing) {
      throw new AppError(409, 'Este e-mail já está cadastrado.');
    }

    const passwordHash = await bcrypt.hash(data.password, BCRYPT_SALT_ROUNDS);
    const ipAddress = req.ip ?? null;
    const userAgent = req.get('user-agent')?.slice(0, 300) ?? null;

    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: data.name,
          email: data.email,
          passwordHash,
        },
        select: safeUserSelect,
      });

      const consent = await tx.userConsent.create({
        data: {
          userId: user.id,
          termsVersion: data.termsVersion,
          privacyVersion: data.privacyVersion,
          healthDataConsent: true,
          ipAddress,
          userAgent,
        },
        select: {
          id: true,
          termsVersion: true,
          privacyVersion: true,
          healthDataConsent: true,
          acceptedAt: true,
          revokedAt: true,
        },
      });

      return { user, consent };
    });

    const token = signAuthToken(result.user.id);

    res.status(201).json({
      token,
      user: result.user,
      consent: result.consent,
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);

    const userWithHash = await prisma.user.findUnique({
      where: { email: data.email },
      select: {
        ...safeUserSelect,
        passwordHash: true,
      },
    });

    if (!userWithHash) {
      throw new AppError(401, 'E-mail ou senha inválidos.');
    }

    const passwordMatches = await bcrypt.compare(
      data.password,
      userWithHash.passwordHash,
    );

    if (!passwordMatches) {
      throw new AppError(401, 'E-mail ou senha inválidos.');
    }

    const latestConsent = await prisma.userConsent.findFirst({
      where: { userId: userWithHash.id },
      orderBy: { acceptedAt: 'desc' },
      select: {
        id: true,
        termsVersion: true,
        privacyVersion: true,
        healthDataConsent: true,
        acceptedAt: true,
        revokedAt: true,
      },
    });

    const { passwordHash: _omitted, ...safeUser } = userWithHash;
    const token = signAuthToken(safeUser.id);

    res.json({
      token,
      user: safeUser,
      consent: latestConsent,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/me', authenticate, async (req, res, next) => {
  try {
    const userId = req.userId!;

    const [user, consent] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: safeUserSelect,
      }),
      prisma.userConsent.findFirst({
        where: { userId },
        orderBy: { acceptedAt: 'desc' },
        select: {
          id: true,
          termsVersion: true,
          privacyVersion: true,
          healthDataConsent: true,
          acceptedAt: true,
          revokedAt: true,
        },
      }),
    ]);

    if (!user) {
      throw new AppError(404, 'Usuário não encontrado.');
    }

    res.json({ user, consent });
  } catch (error) {
    next(error);
  }
});

export { router as authRouter };

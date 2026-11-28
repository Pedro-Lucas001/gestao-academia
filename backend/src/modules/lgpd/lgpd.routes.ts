import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../../config/prisma.js';
import { authenticate } from '../../middlewares/auth.js';
import { AppError } from '../../middlewares/errorHandler.js';

const router = Router();

const deleteAccountSchema = z.object({
  password: z
    .string()
    .min(1, 'Confirme sua senha atual para excluir a conta definitivamente.'),
});

router.get('/documents', (_req, res) => {
  res.json({
    versions: {
      termsOfUse: '1.0',
      privacyPolicy: '1.0',
      cookiePolicy: '1.0',
      dataRetentionPolicy: '1.0',
    },
    dpoEmail: 'dpo@ironfit.app',
    securityEmail: 'seguranca@ironfit.app',
    updatedAt: '2026-11-28',
  });
});

router.get('/export', authenticate, async (req, res, next) => {
  try {
    const userId = req.userId!;

    const [
      user,
      consents,
      bodyMetrics,
      customExercises,
      workoutPlans,
      workoutSessions,
    ] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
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
        },
      }),
      prisma.userConsent.findMany({
        where: { userId },
        orderBy: { acceptedAt: 'desc' },
        select: {
          id: true,
          termsVersion: true,
          privacyVersion: true,
          healthDataConsent: true,
          acceptedAt: true,
          revokedAt: true,
          ipAddress: true,
          userAgent: true,
        },
      }),
      prisma.bodyMetric.findMany({
        where: { userId },
        orderBy: { recordedAt: 'desc' },
      }),
      prisma.exercise.findMany({
        where: { createdByUserId: userId },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.workoutPlan.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        include: {
          days: {
            orderBy: { dayOrder: 'asc' },
            include: {
              exercises: {
                orderBy: { order: 'asc' },
                include: {
                  exercise: {
                    select: {
                      id: true,
                      slug: true,
                      name: true,
                      primaryMuscle: true,
                      secondaryMuscles: true,
                      movementPattern: true,
                      equipment: true,
                    },
                  },
                },
              },
            },
          },
        },
      }),
      prisma.workoutSession.findMany({
        where: { userId },
        orderBy: { startedAt: 'desc' },
        include: {
          setLogs: {
            orderBy: [{ exerciseId: 'asc' }, { setNumber: 'asc' }],
            include: {
              exercise: {
                select: {
                  id: true,
                  slug: true,
                  name: true,
                  primaryMuscle: true,
                },
              },
            },
          },
        },
      }),
    ]);

    if (!user) {
      throw new AppError(404, 'Usuário não encontrado.');
    }

    const payload = {
      metadata: {
        application: 'IronFit',
        exportedAt: new Date().toISOString(),
        lgpdArticle: 'Art. 18, II e V da Lei nº 13.709/2018 (Acesso e Portabilidade)',
        format: 'application/json',
      },
      user,
      consents,
      bodyMetrics,
      customExercises,
      workoutPlans,
      workoutSessions,
    };

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="ironfit-meus-dados-lgpd.json"',
    );
    res.status(200).send(JSON.stringify(payload, null, 2));
  } catch (error) {
    next(error);
  }
});

router.post('/consent/revoke', authenticate, async (req, res, next) => {
  try {
    const userId = req.userId!;
    const revokedAt = new Date();

    const consent = await prisma.$transaction(async (tx) => {
      const latest = await tx.userConsent.findFirst({
        where: { userId },
        orderBy: { acceptedAt: 'desc' },
      });

      if (latest) {
        await tx.userConsent.updateMany({
          where: { userId, revokedAt: null },
          data: {
            revokedAt,
            healthDataConsent: false,
          },
        });

        return tx.userConsent.findUnique({
          where: { id: latest.id },
          select: {
            id: true,
            termsVersion: true,
            privacyVersion: true,
            healthDataConsent: true,
            acceptedAt: true,
            revokedAt: true,
          },
        });
      }

      return tx.userConsent.create({
        data: {
          userId,
          termsVersion: '1.0',
          privacyVersion: '1.0',
          healthDataConsent: false,
          revokedAt,
          ipAddress: req.ip ?? null,
          userAgent: req.get('user-agent')?.slice(0, 300) ?? null,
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
    });

    res.json({
      revoked: true,
      revokedAt: revokedAt.toISOString(),
      consent,
      message:
        'Consentimento para tratamento de dados sensíveis de saúde revogado conforme Art. 18, IX da LGPD.',
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/account', authenticate, async (req, res, next) => {
  try {
    const userId = req.userId!;
    const { password } = deleteAccountSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, passwordHash: true },
    });

    if (!user) {
      throw new AppError(404, 'Usuário não encontrado.');
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      throw new AppError(401, 'Senha incorreta. A exclusão foi cancelada.');
    }

    await prisma.user.delete({
      where: { id: userId },
    });

    res.json({
      deleted: true,
      message:
        'Conta e todos os dados vinculados foram eliminados definitivamente em cascata.',
    });
  } catch (error) {
    next(error);
  }
});

export { router as lgpdRouter };

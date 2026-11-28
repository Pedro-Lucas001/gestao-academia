import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';
import { env } from '../config/env.js';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code?: string;

  constructor(statusCode: number, message: string, code?: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = 'AppError';
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      ...(err.code ? { code: err.code } : {}),
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Dados de entrada inválidos.',
      issues: err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({
        error: 'Registro duplicado para um identificador único.',
      });
      return;
    }
    if (err.code === 'P2021' || err.code === 'P2022') {
      res.status(503).json({
        error:
          'Banco de dados desatualizado. Execute as migrations do Prisma (prisma migrate deploy).',
      });
      return;
    }
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    if (env.nodeEnv !== 'test') {
      console.error(`[DB Init Error] ${err.message}`);
    }
    res.status(503).json({
      error:
        'Não foi possível conectar ao banco de dados. Verifique DATABASE_URL e DIRECT_URL.',
    });
    return;
  }

  // Log sanitizado: nunca registra req.body, tokens, senhas ou PII
  const safeMessage =
    err instanceof Error ? err.message : 'Erro interno inesperado';
  if (env.nodeEnv !== 'test') {
    console.error(`[API Error] ${safeMessage}`);
  }

  if (err instanceof Error && err.message.startsWith('JWT_SECRET')) {
    res.status(500).json({
      error:
        'Configuração de autenticação incompleta no servidor (JWT_SECRET).',
    });
    return;
  }

  res.status(500).json({
    error: 'Erro interno do servidor.',
  });
}

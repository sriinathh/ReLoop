// @reloop/backend — Global Express error handler middleware

import { Request, Response, NextFunction } from 'express';
import { Error as MongooseError } from 'mongoose';
import { ZodError } from 'zod';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';
import { AppError, ValidationError, UnauthorizedError, NotFoundError } from '../utils/errors';
import { logger } from '../utils/logger';
import { config } from '../config';

// ─── Error Handler ────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let code = 'INTERNAL_ERROR';
  let errors: Record<string, string[]> | undefined;

  // ── Operational AppError ────────────────────────────────────────────────────
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    code = err.code;

    if (err instanceof ValidationError && err.errors) {
      errors = err.errors;
    }
  }

  // ── Mongoose ValidationError ────────────────────────────────────────────────
  else if (err instanceof MongooseError.ValidationError) {
    statusCode = 400;
    message = 'Validation failed';
    code = 'VALIDATION_ERROR';
    errors = Object.fromEntries(
      Object.entries(err.errors).map(([field, e]) => [field, [e.message]]),
    );
  }

  // ── Mongoose CastError (invalid ObjectId) ───────────────────────────────────
  else if (err instanceof MongooseError.CastError) {
    statusCode = 400;
    message = `Invalid value for field: ${err.path}`;
    code = 'CAST_ERROR';
  }

  // ── JWT Errors ──────────────────────────────────────────────────────────────
  else if (err instanceof TokenExpiredError) {
    statusCode = 401;
    message = 'Token has expired';
    code = 'TOKEN_EXPIRED';
  } else if (err instanceof JsonWebTokenError) {
    statusCode = 401;
    message = 'Invalid token';
    code = 'INVALID_TOKEN';
  }

  // ── ZodError ────────────────────────────────────────────────────────────────
  else if (err instanceof ZodError) {
    statusCode = 400;
    message = 'Validation failed';
    code = 'VALIDATION_ERROR';
    errors = err.flatten().fieldErrors as Record<string, string[]>;
  }

  // ── Mongoose Duplicate Key (code 11000) ─────────────────────────────────────
  else if (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code: number }).code === 11000
  ) {
    statusCode = 409;
    message = 'Duplicate key error — resource already exists';
    code = 'DUPLICATE_KEY';
  }

  // ── Unknown Error ───────────────────────────────────────────────────────────
  else if (err instanceof Error) {
    message = config.isDevelopment ? err.message : 'Internal Server Error';
  }

  // Log non-operational or server errors
  if (statusCode >= 500) {
    logger.error('Unhandled error', {
      err,
      path: req.path,
      method: req.method,
      ip: req.ip,
    });
  }

  res.status(statusCode).json({
    success: false,
    message,
    code,
    ...(errors && { errors }),
    ...(config.isDevelopment && err instanceof Error && { stack: err.stack }),
    timestamp: new Date().toISOString(),
  });
}

// ─── 404 Handler ─────────────────────────────────────────────────────────────

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(new NotFoundError(`Route ${req.method} ${req.path}`));
}

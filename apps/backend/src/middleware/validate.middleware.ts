// @reloop/backend — Zod schema validation middleware factory

import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodSchema, ZodError } from 'zod';

// ─── Validation Target ────────────────────────────────────────────────────────

type ValidationTarget = 'body' | 'query' | 'params';

// ─── Validate Middleware ──────────────────────────────────────────────────────

/**
 * Returns a middleware that validates `req[target]` against the provided Zod
 * schema. On failure it responds with HTTP 400 and structured field errors.
 */
export function validate(
  schema: ZodSchema,
  target: ValidationTarget = 'body',
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const fieldErrors = (result.error as ZodError).flatten().fieldErrors;

      res.status(400).json({
        success: false,
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        errors: fieldErrors,
        timestamp: new Date().toISOString(),
      });

      return;
    }

    // Replace req[target] with the parsed (and possibly coerced) data
    (req as unknown as Record<string, unknown>)[target] = result.data;

    next();
  };
}

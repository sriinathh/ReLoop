// @reloop/backend — Authentication and RBAC authorization middleware stubs

import { Request, Response, NextFunction, RequestHandler } from 'express';
import { UnauthorizedError, ForbiddenError } from '../utils/errors';
import { asyncHandler } from '../utils/async-handler';

// ─── JWT Authentication ───────────────────────────────────────────────────────

/**
 * Verifies the Bearer JWT from the Authorization header and attaches the
 * decoded user to `req.user`. Stubs with TODO — real implementation in
 * the auth feature module.
 */
export const authenticate: RequestHandler = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    // TODO: Extract Bearer token from req.headers.authorization
    // TODO: Verify token using jsonwebtoken and config.jwt.secret
    // TODO: Decode payload and attach { id, role, email } to req.user
    // TODO: Handle TokenExpiredError, JsonWebTokenError
    // TODO: Optionally check token revocation list in Redis

    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    // TODO: Replace stub with actual JWT verification
    throw new UnauthorizedError('Authentication not yet implemented');

    next();
  },
);

// ─── Role-Based Access Control ────────────────────────────────────────────────

/**
 * Factory that returns a middleware which checks if the authenticated user
 * has one of the allowed roles. Must be used after `authenticate`.
 */
export function authorize(...roles: string[]): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    // TODO: Verify req.user is populated (authenticate ran first)
    // TODO: Check req.user.role is included in roles array

    if (!req.user) {
      throw new UnauthorizedError('User not authenticated');
    }

    if (roles.length > 0 && !roles.includes(req.user.role)) {
      throw new ForbiddenError(
        `Role '${req.user.role}' is not permitted. Allowed: ${roles.join(', ')}`,
      );
    }

    next();
  };
}

// ─── Optional Auth ────────────────────────────────────────────────────────────

/**
 * Optionally extracts user from token if present, but does NOT require it.
 * Useful for routes that behave differently for authenticated users.
 */
export const optionalAuthenticate: RequestHandler = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    // TODO: Attempt token extraction and verification
    // TODO: Attach user to req.user if token is valid
    // TODO: Continue without error if no token is provided

    next();
  },
);

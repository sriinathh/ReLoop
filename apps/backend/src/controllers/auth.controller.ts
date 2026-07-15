// @reloop/backend — Authentication controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class AuthController {
  /** POST /auth/register */
  register: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: validate body with Zod schema
    // TODO: call AuthService.register(dto)
    sendSuccess(res, null, 'TODO: register');
  });

  /** POST /auth/login */
  login: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: validate body with Zod schema
    // TODO: call AuthService.login(email, password)
    // TODO: set refresh token in httpOnly cookie
    sendSuccess(res, null, 'TODO: login');
  });

  /** POST /auth/logout */
  logout: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: invalidate refresh token in Redis
    // TODO: clear cookie
    sendSuccess(res, null, 'TODO: logout');
  });

  /** POST /auth/refresh */
  refreshToken: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: verify refresh token from cookie or body
    // TODO: issue new access token
    sendSuccess(res, null, 'TODO: refreshToken');
  });

  /** POST /auth/forgot-password */
  forgotPassword: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: generate and email a password reset link
    sendSuccess(res, null, 'TODO: forgotPassword');
  });

  /** POST /auth/reset-password */
  resetPassword: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: validate reset token and update password
    sendSuccess(res, null, 'TODO: resetPassword');
  });

  /** POST /auth/verify-email */
  verifyEmail: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: validate email verification token
    sendSuccess(res, null, 'TODO: verifyEmail');
  });

  /** POST /auth/google */
  googleSignIn: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: verify Google ID token via Firebase Admin
    // TODO: find or create user
    sendSuccess(res, null, 'TODO: googleSignIn');
  });

  /** GET /auth/me */
  getMe: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: return req.user populated profile from DB
    sendSuccess(res, null, 'TODO: getMe');
  });
}

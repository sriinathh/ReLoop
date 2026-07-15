// @reloop/backend — Authentication routes

import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authRateLimit } from '../middleware/rate-limit.middleware';
import { authenticate } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new AuthController();

// POST /api/v1/auth/register
router.post('/register', authRateLimit, controller.register);

// POST /api/v1/auth/login
router.post('/login', authRateLimit, controller.login);

// POST /api/v1/auth/logout
router.post('/logout', authenticate, controller.logout);

// POST /api/v1/auth/refresh
router.post('/refresh', controller.refreshToken);

// POST /api/v1/auth/forgot-password
router.post('/forgot-password', authRateLimit, controller.forgotPassword);

// POST /api/v1/auth/reset-password
router.post('/reset-password', authRateLimit, controller.resetPassword);

// POST /api/v1/auth/verify-email
router.post('/verify-email', controller.verifyEmail);

// POST /api/v1/auth/google
router.post('/google', controller.googleSignIn);

// GET /api/v1/auth/me
router.get('/me', authenticate, controller.getMe);

export default router;


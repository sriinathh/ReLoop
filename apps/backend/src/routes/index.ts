// @reloop/backend — API v1 router — mounts all domain route modules

import { Router } from 'express';
import authRouter from './auth.routes';
import usersRouter from './users.routes';
import partnersRouter from './partners.routes';
import companiesRouter from './companies.routes';
import pickupsRouter from './pickups.routes';
import scannerRouter from './scanner.routes';
import walletRouter from './wallet.routes';
import ecoPointsRouter from './eco-points.routes';
import rewardsRouter from './rewards.routes';
import pricingRouter from './pricing.routes';
import notificationsRouter from './notifications.routes';
import supportRouter from './support.routes';
import blogRouter from './blog.routes';
import analyticsRouter from './analytics.routes';
import adminRouter from './admin.routes';

// ─── API Router Factory ───────────────────────────────────────────────────────

export function createApiRouter(): Router {
  const router: Router = Router();

  // ── Health Check ─────────────────────────────────────────────────────────────
  router.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'reloop-backend',
      version: process.env['npm_package_version'] ?? '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // ── Domain Routes ─────────────────────────────────────────────────────────────
  router.use('/auth', authRouter);
  router.use('/users', usersRouter);
  router.use('/partners', partnersRouter);
  router.use('/companies', companiesRouter);
  router.use('/pickups', pickupsRouter);
  router.use('/scanner', scannerRouter);
  router.use('/wallet', walletRouter);
  router.use('/eco-points', ecoPointsRouter);
  router.use('/rewards', rewardsRouter);
  router.use('/pricing', pricingRouter);
  router.use('/notifications', notificationsRouter);
  router.use('/support', supportRouter);
  router.use('/blog', blogRouter);
  router.use('/analytics', analyticsRouter);
  router.use('/admin', adminRouter);

  return router;
}


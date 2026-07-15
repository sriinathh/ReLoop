// @reloop/backend — Analytics and reporting routes

import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new AnalyticsController();

router.use(authenticate);

// GET /api/v1/analytics/dashboard — aggregated dashboard stats
router.get('/dashboard', controller.getDashboardStats);

// GET /api/v1/analytics/pickups — pickup analytics
router.get('/pickups', controller.getPickupAnalytics);

// GET /api/v1/analytics/revenue — revenue analytics (admin/partner)
router.get('/revenue', authorize('admin', 'partner'), controller.getRevenueAnalytics);

// GET /api/v1/analytics/users — user growth analytics (admin)
router.get('/users', authorize('admin'), controller.getUserAnalytics);

// GET /api/v1/analytics/materials — material category breakdown
router.get('/materials', controller.getMaterialAnalytics);

// GET /api/v1/analytics/eco-impact — environmental impact metrics
router.get('/eco-impact', controller.getEcoImpactMetrics);

// GET /api/v1/analytics/export — export report as CSV (admin)
router.get('/export', authorize('admin'), controller.exportReport);

export default router;


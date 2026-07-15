// @reloop/backend — Admin panel routes

import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new AdminController();

// All admin routes require admin role
router.use(authenticate, authorize('admin'));

// GET /api/v1/admin/stats — platform-wide statistics
router.get('/stats', controller.getPlatformStats);

// GET /api/v1/admin/users — manage users
router.get('/users', controller.listAllUsers);

// PATCH /api/v1/admin/users/:id/status — ban/activate user
router.patch('/users/:id/status', controller.updateUserStatus);

// GET /api/v1/admin/partners — manage partners
router.get('/partners', controller.listAllPartners);

// PATCH /api/v1/admin/partners/:id/verify — verify a partner
router.patch('/partners/:id/verify', controller.verifyPartner);

// GET /api/v1/admin/audit-logs — system audit logs
router.get('/audit-logs', controller.getAuditLogs);

// POST /api/v1/admin/broadcast — broadcast push notification
router.post('/broadcast', controller.broadcastNotification);

// GET /api/v1/admin/config — platform configuration
router.get('/config', controller.getPlatformConfig);

// PUT /api/v1/admin/config — update platform configuration
router.put('/config', controller.updatePlatformConfig);

export default router;


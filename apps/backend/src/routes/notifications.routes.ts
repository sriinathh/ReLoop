// @reloop/backend — Push notification routes

import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new NotificationController();

router.use(authenticate);

// GET /api/v1/notifications — list user's notifications
router.get('/', controller.listNotifications);

// GET /api/v1/notifications/unread-count
router.get('/unread-count', controller.getUnreadCount);

// PATCH /api/v1/notifications/:id/read — mark as read
router.patch('/:id/read', controller.markAsRead);

// PATCH /api/v1/notifications/read-all — mark all as read
router.patch('/read-all', controller.markAllAsRead);

// DELETE /api/v1/notifications/:id
router.delete('/:id', controller.deleteNotification);

// POST /api/v1/notifications/send — admin: broadcast notification
router.post('/send', authorize('admin'), controller.sendNotification);

// POST /api/v1/notifications/register-token — register FCM device token
router.post('/register-token', controller.registerDeviceToken);

export default router;


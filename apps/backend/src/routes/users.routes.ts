// @reloop/backend — User management routes

import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const router: Router = Router();
const controller = new UserController();

// All user routes require authentication
router.use(authenticate);

// GET /api/v1/users — Admin: list all users
router.get('/', authorize('admin'), controller.listUsers);

// GET /api/v1/users/:id
router.get('/:id', controller.getUserById);

// PUT /api/v1/users/:id
router.put('/:id', controller.updateUser);

// DELETE /api/v1/users/:id — Admin only
router.delete('/:id', authorize('admin'), controller.deleteUser);

// POST /api/v1/users/:id/avatar
router.post('/:id/avatar', uploadSingle('avatar'), controller.uploadAvatar);

// GET /api/v1/users/:id/stats
router.get('/:id/stats', controller.getUserStats);

export default router;


// @reloop/backend — Pickup scheduling and tracking routes

import { Router } from 'express';
import { PickupController } from '../controllers/pickup.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new PickupController();

router.use(authenticate);

// POST /api/v1/pickups — schedule a pickup
router.post('/', controller.schedulePickup);

// GET /api/v1/pickups — list pickups (filtered by role)
router.get('/', controller.listPickups);

// GET /api/v1/pickups/:id
router.get('/:id', controller.getPickupById);

// PATCH /api/v1/pickups/:id/status — partner/admin update status
router.patch('/:id/status', controller.updatePickupStatus);

// DELETE /api/v1/pickups/:id — cancel pickup
router.delete('/:id', controller.cancelPickup);

// GET /api/v1/pickups/:id/tracking
router.get('/:id/tracking', controller.getPickupTracking);

// POST /api/v1/pickups/:id/rate — user rates a completed pickup
router.post('/:id/rate', controller.ratePickup);

export default router;


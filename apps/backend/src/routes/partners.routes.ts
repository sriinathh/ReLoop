// @reloop/backend — Recycling partner routes

import { Router } from 'express';
import { PartnerController } from '../controllers/partner.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new PartnerController();

// GET /api/v1/partners — public list of approved partners
router.get('/', controller.listPartners);

// GET /api/v1/partners/:id — public partner profile
router.get('/:id', controller.getPartnerById);

// POST /api/v1/partners — partner self-registration
router.post('/', controller.registerPartner);

// PUT /api/v1/partners/:id — update own profile
router.put('/:id', authenticate, controller.updatePartner);

// PATCH /api/v1/partners/:id/status — admin approve/reject
router.patch('/:id/status', authenticate, authorize('admin'), controller.updatePartnerStatus);

// GET /api/v1/partners/:id/analytics
router.get('/:id/analytics', authenticate, controller.getPartnerAnalytics);

// GET /api/v1/partners/:id/pickups
router.get('/:id/pickups', authenticate, controller.getPartnerPickups);

export default router;


// @reloop/backend — Pricing rules routes

import { Router } from 'express';
import { PricingController } from '../controllers/pricing.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new PricingController();

// GET /api/v1/pricing — public pricing rules list
router.get('/', controller.listPricingRules);

// GET /api/v1/pricing/:id
router.get('/:id', controller.getPricingRuleById);

// POST /api/v1/pricing — admin: create pricing rule
router.post('/', authenticate, authorize('admin'), controller.createPricingRule);

// PUT /api/v1/pricing/:id — admin: update pricing rule
router.put('/:id', authenticate, authorize('admin'), controller.updatePricingRule);

// DELETE /api/v1/pricing/:id — admin: delete pricing rule
router.delete('/:id', authenticate, authorize('admin'), controller.deletePricingRule);

// POST /api/v1/pricing/calculate — calculate price for materials
router.post('/calculate', controller.calculatePrice);

export default router;


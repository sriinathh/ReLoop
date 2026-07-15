// @reloop/backend — Rewards marketplace routes

import { Router } from 'express';
import { RewardController } from '../controllers/reward.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const router: Router = Router();
const controller = new RewardController();

// GET /api/v1/rewards — public catalogue
router.get('/', controller.listRewards);

// GET /api/v1/rewards/:id
router.get('/:id', controller.getRewardById);

// POST /api/v1/rewards — admin: create reward
router.post('/', authenticate, authorize('admin'), uploadSingle('image'), controller.createReward);

// PUT /api/v1/rewards/:id — admin: update reward
router.put('/:id', authenticate, authorize('admin'), controller.updateReward);

// DELETE /api/v1/rewards/:id — admin: delete reward
router.delete('/:id', authenticate, authorize('admin'), controller.deleteReward);

// POST /api/v1/rewards/:id/claim — user claims a reward
router.post('/:id/claim', authenticate, controller.claimReward);

export default router;


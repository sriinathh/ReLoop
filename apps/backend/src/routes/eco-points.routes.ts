// @reloop/backend — Eco-points routes

import { Router } from 'express';
import { EcoPointController } from '../controllers/eco-point.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new EcoPointController();

router.use(authenticate);

// GET /api/v1/eco-points — current user's eco-point balance
router.get('/', controller.getEcoPoints);

// GET /api/v1/eco-points/history — eco-point transaction history
router.get('/history', controller.getEcoPointHistory);

// GET /api/v1/eco-points/leaderboard — global leaderboard
router.get('/leaderboard', controller.getLeaderboard);

// POST /api/v1/eco-points/award — admin: manually award points
router.post('/award', authorize('admin'), controller.awardPoints);

// POST /api/v1/eco-points/redeem — redeem points for rewards
router.post('/redeem', controller.redeemPoints);

export default router;


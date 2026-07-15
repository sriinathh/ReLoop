// @reloop/backend — Eco-point controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class EcoPointController {
  getEcoPoints: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call EcoPointService.getBalance(req.user.id)
    sendSuccess(res, null, 'TODO: getEcoPoints');
  });

  getEcoPointHistory: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call EcoPointService.getHistory(req.user.id, pagination)
    sendSuccess(res, [], 'TODO: getEcoPointHistory');
  });

  getLeaderboard: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call EcoPointService.getLeaderboard(pagination)
    sendSuccess(res, [], 'TODO: getLeaderboard');
  });

  awardPoints: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call EcoPointService.awardPoints(req.body.userId, req.body.points, reason)
    sendSuccess(res, null, 'TODO: awardPoints', 201);
  });

  redeemPoints: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call EcoPointService.redeemPoints(req.user.id, req.body.points, rewardId)
    sendSuccess(res, null, 'TODO: redeemPoints');
  });
}

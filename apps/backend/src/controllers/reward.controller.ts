// @reloop/backend — Reward controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class RewardController {
  listRewards: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call RewardService.listRewards(pagination, filters)
    sendSuccess(res, [], 'TODO: listRewards');
  });

  getRewardById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call RewardService.getRewardById(req.params.id)
    sendSuccess(res, null, 'TODO: getRewardById');
  });

  createReward: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: upload req.file to Cloudinary
    // TODO: call RewardService.createReward(req.body, imageUrl)
    sendSuccess(res, null, 'TODO: createReward', 201);
  });

  updateReward: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call RewardService.updateReward(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updateReward');
  });

  deleteReward: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call RewardService.deleteReward(req.params.id)
    sendSuccess(res, null, 'TODO: deleteReward');
  });

  claimReward: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call RewardService.claimReward(req.user.id, req.params.id)
    sendSuccess(res, null, 'TODO: claimReward');
  });
}

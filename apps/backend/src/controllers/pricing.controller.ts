// @reloop/backend — Pricing controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class PricingController {
  listPricingRules: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.listRules(pagination, filters)
    sendSuccess(res, [], 'TODO: listPricingRules');
  });

  getPricingRuleById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.getRuleById(req.params.id)
    sendSuccess(res, null, 'TODO: getPricingRuleById');
  });

  createPricingRule: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.createRule(req.body)
    sendSuccess(res, null, 'TODO: createPricingRule', 201);
  });

  updatePricingRule: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.updateRule(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updatePricingRule');
  });

  deletePricingRule: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.deleteRule(req.params.id)
    sendSuccess(res, null, 'TODO: deletePricingRule');
  });

  calculatePrice: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PricingService.calculatePrice(req.body.items)
    sendSuccess(res, null, 'TODO: calculatePrice');
  });
}

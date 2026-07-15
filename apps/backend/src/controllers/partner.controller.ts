// @reloop/backend — Partner controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class PartnerController {
  listPartners: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.listPartners(pagination, filters)
    sendSuccess(res, [], 'TODO: listPartners');
  });

  getPartnerById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.getPartnerById(req.params.id)
    sendSuccess(res, null, 'TODO: getPartnerById');
  });

  registerPartner: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.registerPartner(req.body)
    sendSuccess(res, null, 'TODO: registerPartner', 201);
  });

  updatePartner: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.updatePartner(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updatePartner');
  });

  updatePartnerStatus: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.updateStatus(req.params.id, req.body.status)
    sendSuccess(res, null, 'TODO: updatePartnerStatus');
  });

  getPartnerAnalytics: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PartnerService.getAnalytics(req.params.id)
    sendSuccess(res, null, 'TODO: getPartnerAnalytics');
  });

  getPartnerPickups: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call PickupService.listByPartner(req.params.id, pagination)
    sendSuccess(res, [], 'TODO: getPartnerPickups');
  });
}

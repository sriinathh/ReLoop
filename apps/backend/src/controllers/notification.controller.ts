// @reloop/backend — Notification controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class NotificationController {
  listNotifications: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.listForUser(req.user.id, pagination)
    sendSuccess(res, [], 'TODO: listNotifications');
  });

  getUnreadCount: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.getUnreadCount(req.user.id)
    sendSuccess(res, { count: 0 }, 'TODO: getUnreadCount');
  });

  markAsRead: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.markAsRead(req.params.id, req.user.id)
    sendSuccess(res, null, 'TODO: markAsRead');
  });

  markAllAsRead: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.markAllAsRead(req.user.id)
    sendSuccess(res, null, 'TODO: markAllAsRead');
  });

  deleteNotification: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.delete(req.params.id, req.user.id)
    sendSuccess(res, null, 'TODO: deleteNotification');
  });

  sendNotification: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.broadcast(req.body)
    sendSuccess(res, null, 'TODO: sendNotification', 201);
  });

  registerDeviceToken: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call NotificationService.registerToken(req.user.id, req.body.token, platform)
    sendSuccess(res, null, 'TODO: registerDeviceToken');
  });
}

// @reloop/backend — User management controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class UserController {
  listUsers: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call UserService.listUsers(pagination, filters)
    sendSuccess(res, [], 'TODO: listUsers');
  });

  getUserById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call UserService.getUserById(req.params.id)
    sendSuccess(res, null, 'TODO: getUserById');
  });

  updateUser: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call UserService.updateUser(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updateUser');
  });

  deleteUser: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call UserService.deleteUser(req.params.id)
    sendSuccess(res, null, 'TODO: deleteUser');
  });

  uploadAvatar: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: upload req.file buffer to Cloudinary
    // TODO: update user avatarUrl in DB
    sendSuccess(res, null, 'TODO: uploadAvatar');
  });

  getUserStats: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call UserService.getUserStats(req.params.id)
    sendSuccess(res, null, 'TODO: getUserStats');
  });
}

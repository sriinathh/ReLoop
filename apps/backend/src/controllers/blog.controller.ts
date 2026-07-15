// @reloop/backend — Blog controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class BlogController {
  listPosts: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call BlogService.listPosts(pagination, filters)
    sendSuccess(res, [], 'TODO: listPosts');
  });

  getPostBySlug: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call BlogService.getPostBySlug(req.params.slug)
    sendSuccess(res, null, 'TODO: getPostBySlug');
  });

  createPost: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: upload req.file (cover image) to Cloudinary
    // TODO: call BlogService.createPost(req.user.id, req.body, coverImageUrl)
    sendSuccess(res, null, 'TODO: createPost', 201);
  });

  updatePost: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call BlogService.updatePost(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updatePost');
  });

  deletePost: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call BlogService.deletePost(req.params.id)
    sendSuccess(res, null, 'TODO: deletePost');
  });

  togglePublish: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call BlogService.togglePublish(req.params.id)
    sendSuccess(res, null, 'TODO: togglePublish');
  });
}

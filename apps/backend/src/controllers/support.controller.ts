// @reloop/backend — Support ticket controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class SupportController {
  createTicket: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: upload attachments to Cloudinary
    // TODO: call SupportService.createTicket(req.user.id, req.body, attachmentUrls)
    sendSuccess(res, null, 'TODO: createTicket', 201);
  });

  listTickets: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call SupportService.listTickets(req.user, pagination, filters)
    sendSuccess(res, [], 'TODO: listTickets');
  });

  getTicketById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call SupportService.getTicketById(req.params.id, req.user)
    sendSuccess(res, null, 'TODO: getTicketById');
  });

  updateTicketStatus: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call SupportService.updateStatus(req.params.id, req.body.status)
    sendSuccess(res, null, 'TODO: updateTicketStatus');
  });

  addReply: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call SupportService.addReply(req.params.id, req.user.id, req.body.message)
    sendSuccess(res, null, 'TODO: addReply', 201);
  });

  deleteTicket: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call SupportService.deleteTicket(req.params.id)
    sendSuccess(res, null, 'TODO: deleteTicket');
  });
}

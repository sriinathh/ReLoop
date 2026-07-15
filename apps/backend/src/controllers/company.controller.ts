// @reloop/backend — Company controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class CompanyController {
  listCompanies: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.listCompanies(pagination, filters)
    sendSuccess(res, [], 'TODO: listCompanies');
  });

  getCompanyById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.getCompanyById(req.params.id)
    sendSuccess(res, null, 'TODO: getCompanyById');
  });

  registerCompany: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.registerCompany(req.body)
    sendSuccess(res, null, 'TODO: registerCompany', 201);
  });

  updateCompany: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.updateCompany(req.params.id, req.body)
    sendSuccess(res, null, 'TODO: updateCompany');
  });

  deleteCompany: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.deleteCompany(req.params.id)
    sendSuccess(res, null, 'TODO: deleteCompany');
  });

  listEmployees: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.listEmployees(req.params.id, pagination)
    sendSuccess(res, [], 'TODO: listEmployees');
  });

  inviteEmployee: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call CompanyService.inviteEmployee(req.params.id, req.body.email)
    sendSuccess(res, null, 'TODO: inviteEmployee', 201);
  });
}

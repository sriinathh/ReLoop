// @reloop/backend — Wallet controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class WalletController {
  getWallet: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call WalletService.getWallet(req.user.id)
    sendSuccess(res, null, 'TODO: getWallet');
  });

  listTransactions: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call WalletService.listTransactions(req.user.id, pagination)
    sendSuccess(res, [], 'TODO: listTransactions');
  });

  initiateWithdrawal: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call WalletService.initiateWithdrawal(req.user.id, req.body)
    sendSuccess(res, null, 'TODO: initiateWithdrawal', 201);
  });

  transferFunds: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call WalletService.transferFunds(req.user.id, req.body)
    sendSuccess(res, null, 'TODO: transferFunds');
  });

  getTransactionById: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call WalletService.getTransactionById(req.params.id)
    sendSuccess(res, null, 'TODO: getTransactionById');
  });

  verifyPayment: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: verify Razorpay payment signature
    // TODO: call WalletService.creditWallet(userId, amount)
    sendSuccess(res, null, 'TODO: verifyPayment');
  });
}

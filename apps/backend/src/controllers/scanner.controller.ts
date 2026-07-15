// @reloop/backend — Scanner controller stubs



import { Request, Response, NextFunction , RequestHandler} from 'express';
import { asyncHandler } from '../utils/async-handler';
import { sendSuccess } from '../utils/response';

export class ScannerController {
  scanBarcode: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call ScannerService.scanBarcode(req.file?.buffer)
    // TODO: return material info and recycling instructions
    sendSuccess(res, null, 'TODO: scanBarcode');
  });

  scanQrCode: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call ScannerService.scanQrCode(req.file?.buffer)
    sendSuccess(res, null, 'TODO: scanQrCode');
  });

  identifyMaterial: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call ScannerService.identifyMaterial(req.file?.buffer) via Gemini Vision API
    sendSuccess(res, null, 'TODO: identifyMaterial');
  });

  getScanHistory: RequestHandler = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
    // TODO: call ScannerService.getScanHistory(req.user.id, pagination)
    sendSuccess(res, [], 'TODO: getScanHistory');
  });
}

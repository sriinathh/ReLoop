// @reloop/backend — AI-powered barcode/QR scanner routes

import { Router } from 'express';
import { ScannerController } from '../controllers/scanner.controller';
import { authenticate } from '../middleware/auth.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const router: Router = Router();
const controller = new ScannerController();

router.use(authenticate);

// POST /api/v1/scanner/barcode — scan a product barcode image
router.post('/barcode', uploadSingle('image'), controller.scanBarcode);

// POST /api/v1/scanner/qr — scan a QR code image
router.post('/qr', uploadSingle('image'), controller.scanQrCode);

// POST /api/v1/scanner/identify — AI material identification from image
router.post('/identify', uploadSingle('image'), controller.identifyMaterial);

// GET /api/v1/scanner/history — user's scan history
router.get('/history', controller.getScanHistory);

export default router;


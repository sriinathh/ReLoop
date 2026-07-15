// @reloop/backend — Wallet and transaction routes

import { Router } from 'express';
import { WalletController } from '../controllers/wallet.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new WalletController();

router.use(authenticate);

// GET /api/v1/wallet — get current user's wallet
router.get('/', controller.getWallet);

// GET /api/v1/wallet/transactions — list transactions with pagination
router.get('/transactions', controller.listTransactions);

// POST /api/v1/wallet/withdraw — initiate a withdrawal
router.post('/withdraw', controller.initiateWithdrawal);

// POST /api/v1/wallet/transfer — peer-to-peer transfer
router.post('/transfer', controller.transferFunds);

// GET /api/v1/wallet/transactions/:id
router.get('/transactions/:id', controller.getTransactionById);

// POST /api/v1/wallet/payment/verify — verify Razorpay payment webhook
router.post('/payment/verify', controller.verifyPayment);

export default router;


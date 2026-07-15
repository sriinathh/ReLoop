// @reloop/backend — WalletService stub

import { WalletRepository } from '../repositories/wallet.repository';

export class WalletService {
  constructor(private readonly walletRepo: WalletRepository) {}

  async getWallet(_userId: string): Promise<unknown> {
    // TODO: call walletRepo.findByUserId or create if not exists
    throw new Error('WalletService.getWallet not yet implemented');
  }

  async creditWallet(_userId: string, _amount: number, _reason: string, _refId?: string): Promise<void> {
    // TODO: atomically update wallet balance, create transaction record
    throw new Error('WalletService.creditWallet not yet implemented');
  }

  async debitWallet(_userId: string, _amount: number, _reason: string): Promise<void> {
    // TODO: atomically check balance >= amount, debit, create transaction record
    throw new Error('WalletService.debitWallet not yet implemented');
  }

  async initiateWithdrawal(_userId: string, _dto: unknown): Promise<unknown> {
    // TODO: validate amount, create Razorpay payout, create pending transaction
    throw new Error('WalletService.initiateWithdrawal not yet implemented');
  }

  async listTransactions(_userId: string, _pagination: unknown): Promise<unknown> {
    // TODO: list paginated transactions for user
    throw new Error('WalletService.listTransactions not yet implemented');
  }
}

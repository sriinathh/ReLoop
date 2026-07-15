// @reloop/backend — WalletRepository extending BaseRepository

import { BaseRepository } from './base.repository';
import { Wallet, IWallet } from '../models/Wallet.model';

export class WalletRepository extends BaseRepository<IWallet> {
  constructor() {
    super(Wallet);
  }

  async findByUserId(userId: string): Promise<IWallet | null> {
    // TODO: implement
    return this.findOne({ userId });
  }

  async findOrCreate(userId: string): Promise<IWallet> {
    // TODO: use findOneAndUpdate with upsert: true
    const existing = await this.findByUserId(userId);
    if (existing) return existing;
    return this.create({ userId } as unknown as Partial<IWallet>);
  }
}

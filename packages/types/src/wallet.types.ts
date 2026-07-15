// @reloop/types — Wallet, transaction, eco-points, and reward interfaces

import type {
  CurrencyAmount,
  ID,
  Timestamp,
  TransactionStatus,
  TransactionType,
} from './common.types';

export interface Wallet {
  id: ID;
  userId: ID;
  balance: CurrencyAmount;
  currency: string; // ISO 4217, e.g. 'INR'
  isLocked: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Transaction {
  id: ID;
  walletId: ID;
  type: TransactionType;
  status: TransactionStatus;
  amount: CurrencyAmount;
  balanceAfter: CurrencyAmount;
  reference?: ID; // e.g. pickup id, payout id
  description?: string;
  createdAt: Timestamp;
}

export interface EcoPoints {
  id: ID;
  userId: ID;
  balance: number;
  lifetimeEarned: number;
  lifetimeRedeemed: number;
  updatedAt: Timestamp;
}

export interface Reward {
  id: ID;
  title: string;
  description?: string;
  pointsCost: number;
  imageUrl?: string;
  isActive: boolean;
  stock?: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

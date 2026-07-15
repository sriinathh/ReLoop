// @reloop/backend — Wallet Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface IWallet extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  balance: number;
  currency: string;
  totalEarned: number;
  totalWithdrawn: number;
  isLocked: boolean;
  lockedReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const walletSchema = new Schema<IWallet>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    balance: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: 'INR' },
    totalEarned: { type: Number, default: 0 },
    totalWithdrawn: { type: Number, default: 0 },
    isLocked: { type: Boolean, default: false },
    lockedReason: { type: String },
  },
  { timestamps: true },
);

// TODO: walletSchema.methods.credit = async function(amount, session?) { ... }
// TODO: walletSchema.methods.debit = async function(amount, session?) { ... }

export const Wallet = mongoose.model<IWallet>('Wallet', walletSchema);

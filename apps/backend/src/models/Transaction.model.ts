// @reloop/backend — Transaction Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface ITransaction extends Document {
  _id: mongoose.Types.ObjectId;
  walletId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  type: 'credit' | 'debit' | 'withdrawal' | 'transfer' | 'refund' | 'bonus';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  description?: string;
  referenceId?: string;
  referenceType?: 'pickup' | 'reward' | 'withdrawal' | 'transfer' | 'payment';
  paymentProvider?: 'razorpay' | 'internal';
  paymentOrderId?: string;
  paymentId?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema = new Schema<ITransaction>(
  {
    walletId: { type: Schema.Types.ObjectId, ref: 'Wallet', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: ['credit', 'debit', 'withdrawal', 'transfer', 'refund', 'bonus'],
      required: true,
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['pending', 'completed', 'failed', 'cancelled'], default: 'pending', index: true },
    description: { type: String },
    referenceId: { type: String, index: true },
    referenceType: {
      type: String,
      enum: ['pickup', 'reward', 'withdrawal', 'transfer', 'payment'],
    },
    paymentProvider: { type: String, enum: ['razorpay', 'internal'] },
    paymentOrderId: { type: String },
    paymentId: { type: String },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ walletId: 1, type: 1 });
transactionSchema.index({ status: 1 });

export const Transaction = mongoose.model<ITransaction>('Transaction', transactionSchema);

// @reloop/backend — EcoPoint (ledger entry) Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface IEcoPoint extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  type: 'earn' | 'redeem' | 'expire' | 'bonus' | 'adjustment';
  points: number;
  balance: number;
  reason: string;
  referenceId?: mongoose.Types.ObjectId;
  referenceType?: 'pickup' | 'reward' | 'admin' | 'signup_bonus' | 'referral';
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ecoPointSchema = new Schema<IEcoPoint>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['earn', 'redeem', 'expire', 'bonus', 'adjustment'], required: true },
    points: { type: Number, required: true },
    balance: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    referenceId: { type: Schema.Types.ObjectId, index: true },
    referenceType: {
      type: String,
      enum: ['pickup', 'reward', 'admin', 'signup_bonus', 'referral'],
    },
    expiresAt: { type: Date },
  },
  { timestamps: true },
);

ecoPointSchema.index({ userId: 1, createdAt: -1 });
ecoPointSchema.index({ userId: 1, type: 1 });
ecoPointSchema.index({ expiresAt: 1 }, { sparse: true });

export const EcoPoint = mongoose.model<IEcoPoint>('EcoPoint', ecoPointSchema);

// @reloop/backend — Reward (marketplace item) Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface IReward extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  imageUrl?: string;
  type: 'voucher' | 'product' | 'experience' | 'donation';
  pointsCost: number;
  stock?: number;
  isUnlimited: boolean;
  isActive: boolean;
  claimedCount: number;
  expiresAt?: Date;
  partnerName?: string;
  partnerLogoUrl?: string;
  terms?: string;
  category?: string;
  tags: string[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const rewardSchema = new Schema<IReward>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    imageUrl: { type: String },
    type: { type: String, enum: ['voucher', 'product', 'experience', 'donation'], required: true },
    pointsCost: { type: Number, required: true, min: 1 },
    stock: { type: Number, min: 0 },
    isUnlimited: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
    claimedCount: { type: Number, default: 0 },
    expiresAt: { type: Date },
    partnerName: { type: String },
    partnerLogoUrl: { type: String },
    terms: { type: String },
    category: { type: String },
    tags: { type: [String], default: [] },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

rewardSchema.index({ isActive: 1, pointsCost: 1 });
rewardSchema.index({ type: 1, isActive: 1 });

export const Reward = mongoose.model<IReward>('Reward', rewardSchema);

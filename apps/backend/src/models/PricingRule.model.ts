// @reloop/backend — PricingRule Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface IPricingRule extends Document {
  _id: mongoose.Types.ObjectId;
  categoryId: mongoose.Types.ObjectId;
  pricePerKg: number;
  currency: string;
  minWeightKg?: number;
  maxWeightKg?: number;
  effectiveFrom: Date;
  effectiveTo?: Date;
  isActive: boolean;
  region?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const pricingRuleSchema = new Schema<IPricingRule>(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    pricePerKg: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'INR' },
    minWeightKg: { type: Number, min: 0 },
    maxWeightKg: { type: Number, min: 0 },
    effectiveFrom: { type: Date, required: true },
    effectiveTo: { type: Date },
    isActive: { type: Boolean, default: true, index: true },
    region: { type: String, trim: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

pricingRuleSchema.index({ categoryId: 1, isActive: 1, effectiveFrom: 1 });
pricingRuleSchema.index({ region: 1, isActive: 1 });

export const PricingRule = mongoose.model<IPricingRule>('PricingRule', pricingRuleSchema);

// @reloop/backend — Company (corporate client) Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface ICompany extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  registrationNumber?: string;
  gstNumber?: string;
  logoUrl?: string;
  description?: string;
  industry?: string;
  size?: 'startup' | 'sme' | 'enterprise';
  status: 'active' | 'inactive' | 'suspended';
  adminUserId: mongoose.Types.ObjectId;
  contactEmail: string;
  contactPhone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
  };
  totalEmployees: number;
  totalPickups: number;
  totalWasteKg: number;
  totalEcoPoints: number;
  subscriptionPlan?: 'free' | 'basic' | 'premium' | 'enterprise';
  createdAt: Date;
  updatedAt: Date;
}

const companySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true, trim: true },
    registrationNumber: { type: String, trim: true },
    gstNumber: { type: String, trim: true },
    logoUrl: { type: String },
    description: { type: String },
    industry: { type: String },
    size: { type: String, enum: ['startup', 'sme', 'enterprise'] },
    status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active', index: true },
    adminUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    contactEmail: { type: String, required: true, lowercase: true, trim: true },
    contactPhone: { type: String, trim: true },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      pincode: String,
    },
    totalEmployees: { type: Number, default: 0 },
    totalPickups: { type: Number, default: 0 },
    totalWasteKg: { type: Number, default: 0 },
    totalEcoPoints: { type: Number, default: 0 },
    subscriptionPlan: { type: String, enum: ['free', 'basic', 'premium', 'enterprise'], default: 'free' },
  },
  { timestamps: true },
);

companySchema.index({ name: 1 });
companySchema.index({ status: 1 });

export const Company = mongoose.model<ICompany>('Company', companySchema);

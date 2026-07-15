// @reloop/backend — Partner (recycling agent/business) Mongoose model

import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IPartner extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  businessName: string;
  businessType: 'individual' | 'company' | 'ngo';
  registrationNumber?: string;
  gstNumber?: string;
  logoUrl?: string;
  description?: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  isVerified: boolean;
  acceptedCategories: mongoose.Types.ObjectId[];
  serviceAreas: Array<{
    city: string;
    state: string;
    pincode?: string;
    radius?: number;
  }>;
  location?: {
    type: 'Point';
    coordinates: [number, number];
  };
  bankDetails?: {
    accountHolderName?: string;
    accountNumber?: string;
    ifscCode?: string;
    bankName?: string;
  };
  rating: number;
  totalPickups: number;
  totalEarnings: number;
  contactEmail: string;
  contactPhone: string;
  operatingHours?: {
    open: string;
    close: string;
    days: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const partnerSchema = new Schema<IPartner>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    businessName: { type: String, required: true, trim: true },
    businessType: { type: String, enum: ['individual', 'company', 'ngo'], required: true },
    registrationNumber: { type: String, trim: true },
    gstNumber: { type: String, trim: true },
    logoUrl: { type: String },
    description: { type: String },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'suspended'],
      default: 'pending',
      index: true,
    },
    isVerified: { type: Boolean, default: false },
    acceptedCategories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    serviceAreas: [
      {
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: String,
        radius: Number,
      },
    ],
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] },
    },
    bankDetails: {
      accountHolderName: { type: String, select: false },
      accountNumber: { type: String, select: false },
      ifscCode: { type: String, select: false },
      bankName: { type: String, select: false },
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalPickups: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    contactEmail: { type: String, required: true, lowercase: true, trim: true },
    contactPhone: { type: String, required: true, trim: true },
    operatingHours: {
      open: String,
      close: String,
      days: [String],
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

partnerSchema.index({ location: '2dsphere' });
partnerSchema.index({ status: 1, isVerified: 1 });
partnerSchema.index({ 'serviceAreas.city': 1 });

// TODO: partnerSchema.statics.findNearby = async function(lat, lng, radiusKm) { ... }

export const Partner = mongoose.model<IPartner>('Partner', partnerSchema);

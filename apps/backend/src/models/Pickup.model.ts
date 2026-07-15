// @reloop/backend — Pickup Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface IPickupItem {
  categoryId: mongoose.Types.ObjectId;
  estimatedWeightKg: number;
  actualWeightKg?: number;
  pricePerKg?: number;
  totalAmount?: number;
  imageUrls?: string[];
}

export interface IPickup extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  partnerId?: mongoose.Types.ObjectId;
  companyId?: mongoose.Types.ObjectId;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled' | 'failed';
  items: IPickupItem[];
  scheduledAt: Date;
  pickedUpAt?: Date;
  completedAt?: Date;
  pickupAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country?: string;
    coordinates?: { lat: number; lng: number };
  };
  notes?: string;
  totalEstimatedAmount: number;
  totalActualAmount?: number;
  totalWeightKg?: number;
  ecoPointsEarned?: number;
  rating?: number;
  ratingNote?: string;
  cancellationReason?: string;
  trackingHistory: Array<{
    status: string;
    timestamp: Date;
    note?: string;
    location?: { lat: number; lng: number };
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const pickupSchema = new Schema<IPickup>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    partnerId: { type: Schema.Types.ObjectId, ref: 'Partner', index: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', index: true },
    status: {
      type: String,
      enum: ['pending', 'assigned', 'in_progress', 'completed', 'cancelled', 'failed'],
      default: 'pending',
      index: true,
    },
    items: [
      {
        categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
        estimatedWeightKg: { type: Number, required: true, min: 0 },
        actualWeightKg: { type: Number, min: 0 },
        pricePerKg: { type: Number, min: 0 },
        totalAmount: { type: Number, min: 0 },
        imageUrls: [String],
      },
    ],
    scheduledAt: { type: Date, required: true, index: true },
    pickedUpAt: { type: Date },
    completedAt: { type: Date },
    pickupAddress: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      country: { type: String, default: 'India' },
      coordinates: { lat: Number, lng: Number },
    },
    notes: { type: String },
    totalEstimatedAmount: { type: Number, default: 0 },
    totalActualAmount: { type: Number },
    totalWeightKg: { type: Number },
    ecoPointsEarned: { type: Number, default: 0 },
    rating: { type: Number, min: 1, max: 5 },
    ratingNote: { type: String },
    cancellationReason: { type: String },
    trackingHistory: [
      {
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        note: String,
        location: { lat: Number, lng: Number },
      },
    ],
  },
  { timestamps: true },
);

pickupSchema.index({ userId: 1, status: 1 });
pickupSchema.index({ partnerId: 1, status: 1 });
pickupSchema.index({ scheduledAt: 1 });
pickupSchema.index({ createdAt: -1 });

export const Pickup = mongoose.model<IPickup>('Pickup', pickupSchema);

// @reloop/backend — Notification Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  body: string;
  type: 'pickup' | 'wallet' | 'eco_points' | 'reward' | 'system' | 'support' | 'promo';
  isRead: boolean;
  readAt?: Date;
  data?: Record<string, unknown>;
  imageUrl?: string;
  actionUrl?: string;
  priority: 'low' | 'normal' | 'high';
  sentVia: Array<'push' | 'email' | 'sms' | 'in_app'>;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    type: {
      type: String,
      enum: ['pickup', 'wallet', 'eco_points', 'reward', 'system', 'support', 'promo'],
      required: true,
      index: true,
    },
    isRead: { type: Boolean, default: false, index: true },
    readAt: { type: Date },
    data: { type: Schema.Types.Mixed },
    imageUrl: { type: String },
    actionUrl: { type: String },
    priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
    sentVia: { type: [String], enum: ['push', 'email', 'sms', 'in_app'], default: ['in_app'] },
  },
  { timestamps: true },
);

notificationSchema.index({ userId: 1, isRead: 1 });
notificationSchema.index({ userId: 1, createdAt: -1 });
// TTL index: auto-delete notifications older than 90 days
notificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

export const Notification = mongoose.model<INotification>('Notification', notificationSchema);

// @reloop/backend — Recyclable material Category Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  iconUrl?: string;
  imageUrl?: string;
  parentId?: mongoose.Types.ObjectId;
  isActive: boolean;
  sortOrder: number;
  tags: string[];
  recyclingTips?: string;
  ecoPointsPerKg: number;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String },
    iconUrl: { type: String },
    imageUrl: { type: String },
    parentId: { type: Schema.Types.ObjectId, ref: 'Category', index: true },
    isActive: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    recyclingTips: { type: String },
    ecoPointsPerKg: { type: Number, default: 10, min: 0 },
  },
  { timestamps: true },
);

categorySchema.index({ name: 1, isActive: 1 });

export const Category = mongoose.model<ICategory>('Category', categorySchema);

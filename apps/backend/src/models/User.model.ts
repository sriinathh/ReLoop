// @reloop/backend — User Mongoose model

import mongoose, { Document, Schema, Model } from 'mongoose';

// ─── Interface ────────────────────────────────────────────────────────────────

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  email: string;
  phone?: string;
  passwordHash?: string;
  firstName: string;
  lastName: string;
  displayName?: string;
  avatarUrl?: string;
  role: 'user' | 'partner' | 'company_admin' | 'admin' | 'support' | 'editor';
  status: 'active' | 'inactive' | 'suspended' | 'pending_verification';
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  googleId?: string;
  fcmTokens: string[];
  devicePlatform?: 'ios' | 'android' | 'web';
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
    coordinates?: { lat: number; lng: number };
  };
  companyId?: mongoose.Types.ObjectId;
  partnerId?: mongoose.Types.ObjectId;
  lastLoginAt?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
  createdAt: Date;
  updatedAt: Date;

  // Virtuals
  fullName: string;
}

export interface IUserMethods {
  // TODO: comparePassword(password: string): Promise<boolean>
  // TODO: generatePasswordResetToken(): string
  // TODO: generateEmailVerificationToken(): string
}

export type UserModel = Model<IUser, Record<string, never>, IUserMethods>;

// ─── Schema ───────────────────────────────────────────────────────────────────

const userSchema = new Schema<IUser, UserModel, IUserMethods>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    phone: { type: String, trim: true, sparse: true },
    passwordHash: { type: String, select: false },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    displayName: { type: String, trim: true },
    avatarUrl: { type: String },
    role: {
      type: String,
      enum: ['user', 'partner', 'company_admin', 'admin', 'support', 'editor'],
      default: 'user',
      index: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'suspended', 'pending_verification'],
      default: 'pending_verification',
      index: true,
    },
    isEmailVerified: { type: Boolean, default: false },
    isPhoneVerified: { type: Boolean, default: false },
    googleId: { type: String, sparse: true, index: true },
    fcmTokens: { type: [String], default: [] },
    devicePlatform: { type: String, enum: ['ios', 'android', 'web'] },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      pincode: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', index: true },
    partnerId: { type: Schema.Types.ObjectId, ref: 'Partner', index: true },
    lastLoginAt: { type: Date },
    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
    emailVerificationToken: { type: String, select: false },
    emailVerificationExpires: { type: Date, select: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// ─── Virtuals ─────────────────────────────────────────────────────────────────

userSchema.virtual('fullName').get(function (this: IUser) {
  return `${this.firstName} ${this.lastName}`;
});

// ─── Indexes ──────────────────────────────────────────────────────────────────

userSchema.index({ email: 1, status: 1 });
userSchema.index({ companyId: 1, role: 1 });
userSchema.index({ createdAt: -1 });

// ─── Pre-save Hooks ───────────────────────────────────────────────────────────

userSchema.pre('save', async function (next) {
  // TODO: if this.isModified('passwordHash'), hash the password using bcryptjs
  next();
});

// ─── Instance Methods ─────────────────────────────────────────────────────────

userSchema.methods.comparePassword = async function (_password: string): Promise<boolean> {
  // TODO: use bcryptjs.compare(password, this.passwordHash)
  throw new Error('comparePassword not yet implemented');
};

// ─── Statics ─────────────────────────────────────────────────────────────────

// TODO: userSchema.statics.findByEmail = async function(email: string) { ... }

// ─── Model Export ─────────────────────────────────────────────────────────────

export const User = mongoose.model<IUser, UserModel>('User', userSchema);

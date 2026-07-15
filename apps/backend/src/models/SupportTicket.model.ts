// @reloop/backend — SupportTicket Mongoose model

import mongoose, { Document, Schema } from 'mongoose';

export interface ITicketReply {
  authorId: mongoose.Types.ObjectId;
  authorRole: string;
  message: string;
  attachments?: string[];
  createdAt: Date;
}

export interface ISupportTicket extends Document {
  _id: mongoose.Types.ObjectId;
  ticketNumber: string;
  userId: mongoose.Types.ObjectId;
  subject: string;
  description: string;
  category: 'pickup' | 'wallet' | 'account' | 'technical' | 'other';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: mongoose.Types.ObjectId;
  attachments: string[];
  replies: ITicketReply[];
  resolvedAt?: Date;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const supportTicketSchema = new Schema<ISupportTicket>(
  {
    ticketNumber: { type: String, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['pickup', 'wallet', 'account', 'technical', 'other'],
      required: true,
    },
    status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open', index: true },
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    attachments: { type: [String], default: [] },
    replies: [
      {
        authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        authorRole: { type: String, required: true },
        message: { type: String, required: true },
        attachments: [String],
        createdAt: { type: Date, default: Date.now },
      },
    ],
    resolvedAt: { type: Date },
    closedAt: { type: Date },
  },
  { timestamps: true },
);

supportTicketSchema.pre('save', function (next) {
  if (this.isNew && !this.ticketNumber) {
    // TODO: Generate a unique ticket number like TKT-YYYYMMDD-XXXXX
    this.ticketNumber = `TKT-${Date.now()}`;
  }
  next();
});

supportTicketSchema.index({ userId: 1, status: 1 });
supportTicketSchema.index({ status: 1, priority: 1 });
supportTicketSchema.index({ createdAt: -1 });

export const SupportTicket = mongoose.model<ISupportTicket>('SupportTicket', supportTicketSchema);

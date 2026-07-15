// @reloop/backend — MongoDB connection manager using Mongoose

import mongoose from 'mongoose';
import { config } from './index';
import { logger } from '../utils/logger';

// ─── Connection ───────────────────────────────────────────────────────────────

export async function connectDatabase(): Promise<void> {
  const mongooseOptions: mongoose.ConnectOptions = {
    autoIndex: config.isDevelopment,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };

  // Attach connection event handlers
  mongoose.connection.on('connected', () => {
    logger.info('✅ MongoDB connected');
  });

  mongoose.connection.on('error', (err: Error) => {
    logger.error('❌ MongoDB connection error', { error: err.message });
  });

  mongoose.connection.on('disconnected', () => {
    logger.warn('⚠️  MongoDB disconnected');
  });

  mongoose.connection.on('reconnected', () => {
    logger.info('🔄 MongoDB reconnected');
  });

  await mongoose.connect(config.databaseUrl, mongooseOptions);
}

// ─── Disconnection ────────────────────────────────────────────────────────────

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  logger.info('MongoDB connection closed');
}

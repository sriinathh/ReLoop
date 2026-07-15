// @reloop/backend — Redis client factory using ioredis

import Redis from 'ioredis';
import { config } from './index';
import { logger } from '../utils/logger';

// ─── Client Creation ──────────────────────────────────────────────────────────

export function createRedisClient(): Redis {
  const client = new Redis(config.redisUrl, {
    maxRetriesPerRequest: 3,
    lazyConnect: false,
    retryStrategy(times: number) {
      const delay = Math.min(times * 100, 3000);
      return delay;
    },
  });

  client.on('connect', () => {
    logger.info('✅ Redis connecting…');
  });

  client.on('ready', () => {
    logger.info('✅ Redis ready');
  });

  client.on('error', (err: Error) => {
    logger.error('❌ Redis error', { error: err.message });
  });

  client.on('close', () => {
    logger.warn('⚠️  Redis connection closed');
  });

  client.on('reconnecting', () => {
    logger.info('🔄 Redis reconnecting…');
  });

  return client;
}

// ─── Singleton Export ─────────────────────────────────────────────────────────

/** Lazily-created singleton Redis client for the application */
let _redisClient: Redis | null = null;

export function getRedisClient(): Redis {
  if (!_redisClient) {
    _redisClient = createRedisClient();
  }
  return _redisClient;
}

export type RedisClient = Redis;

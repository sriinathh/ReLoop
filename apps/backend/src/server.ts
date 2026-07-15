// @reloop/backend — Server entry point: bootstrap, connect, listen, graceful shutdown

import 'dotenv/config';
import 'express-async-errors';
import http from 'http';

import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/database';
import { createRedisClient } from './config/redis';
import { createSocketServer, setupSocketIO } from './socket';
import { config } from './config';
import { logger } from './utils/logger';

// ─── Bootstrap ────────────────────────────────────────────────────────────────

async function bootstrap(): Promise<void> {
  // 1. Create Express application
  const app = createApp();

  // 2. Create HTTP server
  const httpServer = http.createServer(app);

  // 3. Initialize Socket.IO
  const io = createSocketServer(httpServer);
  setupSocketIO(io);

  // 4. Connect to MongoDB
  await connectDatabase();

  // 5. Connect to Redis
  const redisClient = createRedisClient();
  // TODO: attach redisClient to app.locals or a DI container
  app.locals['redis'] = redisClient;

  // 6. Start listening
  httpServer.listen(config.port, () => {
    logger.info(`🚀 ReLoop backend listening on port ${config.port}`, {
      env: config.nodeEnv,
      pid: process.pid,
    });

    if (!config.isProduction) {
      logger.info(`📚 Swagger docs: http://localhost:${config.port}/api/docs`);
    }
  });

  // 7. Graceful shutdown
  setupGracefulShutdown(httpServer, redisClient);
}

// ─── Graceful Shutdown ────────────────────────────────────────────────────────

function setupGracefulShutdown(
  server: http.Server,
  redisClient: ReturnType<typeof createRedisClient>,
): void {
  const shutdown = async (signal: string): Promise<void> => {
    logger.info(`Received ${signal}. Starting graceful shutdown…`);

    // Stop accepting new connections
    server.close(async () => {
      try {
        await disconnectDatabase();
        await redisClient.quit();
        logger.info('Graceful shutdown complete.');
        process.exit(0);
      } catch (err) {
        logger.error('Error during graceful shutdown', { err });
        process.exit(1);
      }
    });

    // Force shutdown after 30s if graceful shutdown takes too long
    setTimeout(() => {
      logger.error('Forced shutdown after timeout.');
      process.exit(1);
    }, 30_000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception', { err });
    process.exit(1);
  });

  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled Rejection', { reason });
    process.exit(1);
  });
}

// ─── Run ──────────────────────────────────────────────────────────────────────

bootstrap().catch((err) => {
  logger.error('Failed to bootstrap server', { err });
  process.exit(1);
});

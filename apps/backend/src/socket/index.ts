// @reloop/backend — Socket.IO setup — registers all namespace handlers

import { Server } from 'socket.io';
import { setupTrackingNamespace } from './tracking.socket';
import { setupNotificationNamespace } from './notification.socket';
import { logger } from '../utils/logger';
import { config } from '../config';

// ─── Socket.IO Bootstrap ──────────────────────────────────────────────────────

export function setupSocketIO(io: Server): void {
  // Global Socket.IO middleware (applied to all namespaces)
  io.use((_socket, next) => {
    // TODO: global auth middleware — verify socket.handshake.auth.token
    next();
  });

  // Log all connections at default namespace level
  io.on('connection', (socket) => {
    logger.info('Socket.IO client connected', {
      socketId: socket.id,
      origin: socket.handshake.headers.origin,
    });

    socket.on('disconnect', (reason) => {
      logger.debug('Socket.IO client disconnected', { socketId: socket.id, reason });
    });
  });

  // Register domain namespaces
  setupTrackingNamespace(io);
  setupNotificationNamespace(io);

  logger.info('Socket.IO namespaces registered: /tracking, /notifications');
}

// ─── Socket.IO Server Factory ─────────────────────────────────────────────────

export function createSocketServer(httpServer: import('http').Server): Server {
  return new Server(httpServer, {
    cors: {
      origin: config.corsOrigins,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
    pingTimeout: 60000,
    pingInterval: 25000,
  });
}

// @reloop/backend — Socket.IO /notifications namespace for real-time notifications

import { Server, Namespace } from 'socket.io';
import { logger } from '../utils/logger';

// ─── Notification Namespace Setup ─────────────────────────────────────────────

export function setupNotificationNamespace(io: Server): void {
  const notifications: Namespace = io.of('/notifications');

  notifications.on('connection', (socket) => {
    logger.info('Socket connected to /notifications', { socketId: socket.id });

    // TODO: verify JWT from socket.handshake.auth.token
    // TODO: const userId = socket.handshake.auth.userId;

    // Join user-specific room
    socket.on('join:user', (userId: string) => {
      socket.join(`user:${userId}`);
      logger.debug('Socket joined user notification room', { socketId: socket.id, userId });
    });

    socket.on('disconnect', (reason) => {
      logger.info('Socket disconnected from /notifications', { socketId: socket.id, reason });
    });
  });
}

// ─── Emit Helpers ─────────────────────────────────────────────────────────────

export function emitNotificationToUser(
  io: Server,
  userId: string,
  notification: {
    id: string;
    title: string;
    body: string;
    type: string;
    data?: Record<string, unknown>;
  },
): void {
  io.of('/notifications').to(`user:${userId}`).emit('notification:new', notification);
}

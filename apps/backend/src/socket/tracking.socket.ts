// @reloop/backend — Socket.IO /tracking namespace for real-time pickup tracking

import { Server, Namespace } from 'socket.io';
import { logger } from '../utils/logger';

// ─── Tracking Namespace Setup ─────────────────────────────────────────────────

export function setupTrackingNamespace(io: Server): void {
  const tracking: Namespace = io.of('/tracking');

  tracking.on('connection', (socket) => {
    logger.info('Socket connected to /tracking', { socketId: socket.id });

    // TODO: verify JWT from socket.handshake.auth.token

    // Join a pickup-specific room to receive location updates
    socket.on('join:pickup', (pickupId: string) => {
      socket.join(`pickup:${pickupId}`);
      logger.debug('Socket joined pickup room', { socketId: socket.id, pickupId });
    });

    socket.on('leave:pickup', (pickupId: string) => {
      socket.leave(`pickup:${pickupId}`);
    });

    // Partner emits location updates
    socket.on('location:update', (_data: { pickupId: string; lat: number; lng: number }) => {
      // TODO: validate data, persist location, broadcast to pickup room
      // tracking.to(`pickup:${data.pickupId}`).emit('location:updated', data);
    });

    socket.on('disconnect', (reason) => {
      logger.info('Socket disconnected from /tracking', { socketId: socket.id, reason });
    });
  });
}

// ─── Emit Helpers ─────────────────────────────────────────────────────────────

export function emitPickupStatusUpdate(io: Server, pickupId: string, status: string): void {
  io.of('/tracking').to(`pickup:${pickupId}`).emit('status:updated', { pickupId, status });
}

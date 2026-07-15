// @reloop/backend — NotificationService stub

import { NotificationRepository } from '../repositories/notification.repository';

export class NotificationService {
  constructor(private readonly notificationRepo: NotificationRepository) {}

  async listForUser(_userId: string, _pagination: unknown): Promise<unknown> {
    // TODO: paginate notifications for user
    throw new Error('NotificationService.listForUser not yet implemented');
  }

  async getUnreadCount(_userId: string): Promise<number> {
    // TODO: count unread notifications
    throw new Error('NotificationService.getUnreadCount not yet implemented');
  }

  async markAsRead(_notificationId: string, _userId: string): Promise<void> {
    // TODO: update isRead, readAt
    throw new Error('NotificationService.markAsRead not yet implemented');
  }

  async markAllAsRead(_userId: string): Promise<void> {
    // TODO: bulk update
    throw new Error('NotificationService.markAllAsRead not yet implemented');
  }

  async sendPushNotification(_userId: string, _title: string, _body: string, _data?: unknown): Promise<void> {
    // TODO: fetch user FCM tokens, send via Firebase Admin SDK
    throw new Error('NotificationService.sendPushNotification not yet implemented');
  }

  async broadcast(_dto: unknown): Promise<void> {
    // TODO: get user FCM tokens in batches, send multicast message
    throw new Error('NotificationService.broadcast not yet implemented');
  }

  async registerToken(_userId: string, _token: string, _platform: string): Promise<void> {
    // TODO: update user fcmTokens array (avoid duplicates)
    throw new Error('NotificationService.registerToken not yet implemented');
  }
}

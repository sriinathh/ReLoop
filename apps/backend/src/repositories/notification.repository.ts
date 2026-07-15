// @reloop/backend — NotificationRepository extending BaseRepository

import { BaseRepository } from './base.repository';
import { Notification, INotification } from '../models/Notification.model';

export class NotificationRepository extends BaseRepository<INotification> {
  constructor() {
    super(Notification);
  }

  async findForUser(userId: string, page: number, limit: number) {
    return this.paginate({
      filter: { userId },
      page,
      limit,
      sort: { createdAt: -1 },
    });
  }

  async countUnread(userId: string): Promise<number> {
    return this.count({ userId, isRead: false });
  }

  async markAllRead(userId: string): Promise<void> {
    // TODO: use updateMany
    await this.model.updateMany({ userId, isRead: false }, { isRead: true, readAt: new Date() });
  }
}

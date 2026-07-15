// @reloop/backend — PickupRepository extending BaseRepository

import { BaseRepository } from './base.repository';
import { Pickup, IPickup } from '../models/Pickup.model';

export class PickupRepository extends BaseRepository<IPickup> {
  constructor() {
    super(Pickup);
  }

  async findByUser(userId: string, page: number, limit: number) {
    // TODO: implement paginate with filter { userId }
    return this.paginate({ filter: { userId }, page, limit, sort: { createdAt: -1 } });
  }

  async findByPartner(partnerId: string, page: number, limit: number) {
    // TODO: implement paginate with filter { partnerId }
    return this.paginate({ filter: { partnerId }, page, limit, sort: { scheduledAt: 1 } });
  }

  async findPending() {
    // TODO: implement findMany with status: 'pending'
    return this.findMany({ filter: { status: 'pending' }, sort: { scheduledAt: 1 } });
  }
}

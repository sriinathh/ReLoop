// @reloop/backend — PickupService stub

import { PickupRepository } from '../repositories/pickup.repository';

export class PickupService {
  constructor(private readonly pickupRepo: PickupRepository) {}

  async schedulePickup(_userId: string, _dto: unknown): Promise<unknown> {
    // TODO: validate dto, calculate price estimate, create pickup, assign partner if available
    throw new Error('PickupService.schedulePickup not yet implemented');
  }

  async listPickups(_actorId: string, _role: string, _pagination: unknown): Promise<unknown> {
    // TODO: filter pickups by role (user sees own, partner sees assigned, admin sees all)
    throw new Error('PickupService.listPickups not yet implemented');
  }

  async getPickupById(_id: string): Promise<unknown> {
    // TODO: find pickup, populate references
    throw new Error('PickupService.getPickupById not yet implemented');
  }

  async updateStatus(_id: string, _status: string, _actorId: string): Promise<unknown> {
    // TODO: validate status transition, update pickup, push tracking event, emit Socket.IO event
    throw new Error('PickupService.updateStatus not yet implemented');
  }

  async cancelPickup(_id: string, _userId: string, _reason?: string): Promise<void> {
    // TODO: validate ownership/role, set status: cancelled
    throw new Error('PickupService.cancelPickup not yet implemented');
  }

  async ratePickup(_id: string, _userId: string, _rating: number, _note?: string): Promise<void> {
    // TODO: validate completed status, save rating, update partner avg rating
    throw new Error('PickupService.ratePickup not yet implemented');
  }
}

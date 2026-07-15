// @reloop/backend — PartnerRepository extending BaseRepository

import { BaseRepository } from './base.repository';
import { Partner, IPartner } from '../models/Partner.model';

export class PartnerRepository extends BaseRepository<IPartner> {
  constructor() {
    super(Partner);
  }

  async findByUserId(userId: string): Promise<IPartner | null> {
    return this.findOne({ userId });
  }

  async findApproved(page: number, limit: number) {
    return this.paginate({ filter: { status: 'approved', isVerified: true }, page, limit });
  }

  async findNearby(_lat: number, _lng: number, _radiusKm: number): Promise<IPartner[]> {
    // TODO: use MongoDB $nearSphere geospatial query on location.coordinates
    return [];
  }
}

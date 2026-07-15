// @reloop/backend — UserRepository extending BaseRepository

import { FilterQuery } from 'mongoose';
import { BaseRepository } from './base.repository';
import { User, IUser } from '../models/User.model';

export class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    // TODO: implement
    return this.findOne({ email: email.toLowerCase() } as FilterQuery<IUser>);
  }

  async findByGoogleId(googleId: string): Promise<IUser | null> {
    // TODO: implement
    return this.findOne({ googleId } as FilterQuery<IUser>);
  }

  async updateLastLogin(userId: string): Promise<void> {
    // TODO: call updateById with lastLoginAt: new Date()
    await this.updateById(userId, { lastLoginAt: new Date() });
  }
}

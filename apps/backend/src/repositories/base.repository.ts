// @reloop/backend — Abstract BaseRepository implementing CRUD + pagination for Mongoose

import { Document, FilterQuery, UpdateQuery, Model, SortOrder } from 'mongoose';
import { PaginationMeta } from '../types';
import { buildPaginationMeta } from '../utils/pagination';

// ─── Options Types ────────────────────────────────────────────────────────────

export interface FindManyOptions<T> {
  filter?: FilterQuery<T>;
  sort?: Record<string, SortOrder>;
  populate?: string | string[];
  select?: string;
  lean?: boolean;
}

export interface PaginateOptions<T> extends FindManyOptions<T> {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
}

// ─── Abstract Base Repository ─────────────────────────────────────────────────

export abstract class BaseRepository<T extends Document> {
  protected constructor(protected readonly model: Model<T>) {}

  // ── Read ──────────────────────────────────────────────────────────────────────

  async findById(id: string, select?: string): Promise<T | null> {
    // TODO: handle invalid ObjectId gracefully
    return this.model.findById(id).select(select ?? '').exec();
  }

  async findOne(filter: FilterQuery<T>, select?: string): Promise<T | null> {
    return this.model.findOne(filter).select(select ?? '').exec();
  }

  async findMany(options: FindManyOptions<T> = {}): Promise<T[]> {
    const { filter = {}, sort, populate, select, lean } = options;

    // Use `any` to avoid Mongoose generic chain reassignment type errors
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query: any = this.model.find(filter);

    if (sort) query = query.sort(sort);
    if (select) query = query.select(select);
    if (populate) {
      const populations = Array.isArray(populate) ? populate : [populate];
      for (const p of populations) {
        query = query.populate(p);
      }
    }
    if (lean) return query.lean().exec() as Promise<T[]>;

    return (query.exec() as Promise<T[]>);
  }

  // ── Count ─────────────────────────────────────────────────────────────────────

  async count(filter: FilterQuery<T> = {}): Promise<number> {
    return this.model.countDocuments(filter).exec();
  }

  // ── Paginate ──────────────────────────────────────────────────────────────────

  async paginate(options: PaginateOptions<T>): Promise<PaginatedResult<T>> {
    const { page, limit, filter = {}, sort, populate, select } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.findMany({ filter, sort, populate, select }),
      this.count(filter),
    ]);

    // Apply skip + limit in memory only if needed; or redo with proper query
    // TODO: Refactor to apply skip/limit directly in the query for large datasets
    const slicedData = data.slice(skip, skip + limit);

    return {
      data: slicedData,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  // ── Write ─────────────────────────────────────────────────────────────────────

  async create(data: Partial<T>): Promise<T> {
    const doc = new this.model(data);
    return doc.save();
  }

  async updateById(id: string, update: UpdateQuery<T>): Promise<T | null> {
    return this.model
      .findByIdAndUpdate(id, update, { new: true, runValidators: true })
      .exec();
  }

  async updateOne(filter: FilterQuery<T>, update: UpdateQuery<T>): Promise<T | null> {
    return this.model
      .findOneAndUpdate(filter, update, { new: true, runValidators: true })
      .exec();
  }

  // ── Delete ────────────────────────────────────────────────────────────────────

  async deleteById(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id).exec();
  }

  async deleteMany(filter: FilterQuery<T>): Promise<number> {
    const result = await this.model.deleteMany(filter).exec();
    return result.deletedCount ?? 0;
  }

  // ── Existence Check ───────────────────────────────────────────────────────────

  async exists(filter: FilterQuery<T>): Promise<boolean> {
    const result = await this.model.exists(filter);
    return result !== null;
  }
}

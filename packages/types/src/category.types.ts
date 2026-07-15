// @reloop/types — Waste category and pricing rule interfaces

import type {
  CurrencyAmount,
  ID,
  Status,
  Timestamp,
  WasteUnit,
} from './common.types';

export interface Category {
  id: ID;
  name: string;
  slug: string;
  description?: string;
  parentId?: ID;
  unit: WasteUnit;
  iconUrl?: string;
  status: Status;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface PricingRule {
  id: ID;
  categoryId: ID;
  unit: WasteUnit;
  pricePerUnit: CurrencyAmount; // in paise
  minQuantity?: number;
  maxQuantity?: number;
  effectiveFrom: Timestamp;
  effectiveTo?: Timestamp;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// @reloop/types — Pickup lifecycle domain interfaces

import type {
  Address,
  CurrencyAmount,
  ID,
  PickupStatus,
  Timestamp,
  WasteUnit,
} from './common.types';

export interface PickupItem {
  id: ID;
  categoryId: ID;
  name: string;
  unit: WasteUnit;
  quantity: number;
  estimatedValue: CurrencyAmount;
  finalValue?: CurrencyAmount;
  imageUrl?: string;
}

export interface PickupRating {
  id: ID;
  pickupId: ID;
  ratedBy: ID;
  score: number; // 1-5
  comment?: string;
  createdAt: Timestamp;
}

export interface Pickup {
  id: ID;
  customerId: ID;
  partnerId?: ID;
  status: PickupStatus;
  address: Address;
  items: PickupItem[];
  scheduledAt: Timestamp;
  completedAt?: Timestamp;
  estimatedTotal: CurrencyAmount;
  finalTotal?: CurrencyAmount;
  notes?: string;
  rating?: PickupRating;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

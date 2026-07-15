// @reloop/types — Shared primitive types, enums, and common data structures

export type ID = string;
export type Timestamp = string; // ISO 8601
export type CurrencyAmount = number; // always in paise (INR)

export enum UserRole {
  CUSTOMER = 'customer',
  PARTNER = 'partner',
  COMPANY = 'company',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin',
}

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
}

export enum PickupStatus {
  SCHEDULED = 'scheduled',
  PARTNER_ASSIGNED = 'partner_assigned',
  EN_ROUTE = 'en_route',
  ARRIVED = 'arrived',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  FAILED = 'failed',
}

export enum TransactionType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  WITHDRAWAL = 'withdrawal',
  REFUND = 'refund',
}

export enum TransactionStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  REVERSED = 'reversed',
}

export enum NotificationType {
  PICKUP_UPDATE = 'pickup_update',
  PAYMENT = 'payment',
  ECO_POINTS = 'eco_points',
  SYSTEM = 'system',
  PROMOTION = 'promotion',
}

export enum WasteUnit {
  KG = 'kg',
  PIECE = 'piece',
  LITRE = 'litre',
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
}

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface Address {
  id: ID;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  location: GeoLocation;
  isDefault: boolean;
}

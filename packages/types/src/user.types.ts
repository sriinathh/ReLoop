// @reloop/types — User, Partner, and Company domain interfaces

import type { Address, ID, Status, Timestamp, UserRole } from './common.types';

export interface User {
  id: ID;
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  status: Status;
  addresses: Address[];
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface PartnerVehicle {
  type: string;
  registrationNumber: string;
  capacityKg: number;
}

export interface Partner {
  id: ID;
  userId: ID;
  displayName: string;
  serviceAreas: string[]; // pincodes
  vehicle?: PartnerVehicle;
  aadhaarNumber?: string;
  isAvailable: boolean;
  rating: number; // 0-5
  totalPickups: number;
  status: Status;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CompanyContact {
  name: string;
  email: string;
  phone: string;
  designation?: string;
}

export interface Company {
  id: ID;
  userId: ID;
  legalName: string;
  gstNumber: string;
  industry?: string;
  primaryContact: CompanyContact;
  billingAddress: Address;
  status: Status;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

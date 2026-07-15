// @reloop/partner-dashboard — Partner-specific TypeScript types
// TODO: Extend from @reloop/types when package is built

export type PartnerRole = 'partner' | 'partner_admin';

export interface PartnerProfile {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: PartnerRole;
  vehicleType: string;
  vehiclePlate?: string;
  serviceAreas: string[];
  rating: number;
  totalPickups: number;
  isActive: boolean;
  isVerified: boolean;
  joinedAt: string;
  avatar?: string;
  bio?: string;
}

export type PickupStatus = 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';

export interface Pickup {
  id: string;
  status: PickupStatus;
  address: string;
  lat?: number;
  lng?: number;
  scheduledAt: string;
  completedAt?: string;
  materialTypes: string[];
  estimatedWeight?: number;
  actualWeight?: number;
  earnings?: number;
  userId: string;
  userName?: string;
  userPhone?: string;
  notes?: string;
}

export interface EarningsSummary {
  totalEarnings: number;
  pendingWithdrawal: number;
  thisMonthEarnings: number;
  lastMonthEarnings: number;
  totalPickups: number;
  rating: number;
}

export interface Withdrawal {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestedAt: string;
  processedAt?: string;
  bankAccount?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// @reloop/company-dashboard — Company-specific TypeScript types
// TODO: Extend from @reloop/types when package is built

export type CompanyRole = 'company_admin' | 'company_employee';

export interface CompanyEmployee {
  id: string;
  email: string;
  name: string;
  role: CompanyRole;
  department?: string;
  isActive: boolean;
  joinedAt: string;
  avatar?: string;
}

export interface InventoryItem {
  id: string;
  materialType: string;
  category: 'plastics' | 'metals' | 'paper' | 'electronics' | 'glass' | 'other';
  quantity: number;
  unit: 'kg' | 'ton' | 'unit';
  purchasePrice?: number;
  purchasedAt?: string;
  supplierId?: string;
  status: 'available' | 'reserved' | 'sold' | 'processing';
  storageLocation?: string;
}

export interface MarketplaceListing {
  id: string;
  partnerId: string;
  partnerName: string;
  materialType: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  currency: string;
  location: string;
  availableFrom: string;
  expiresAt?: string;
  description?: string;
  images?: string[];
  isNegotiable: boolean;
}

export interface CompanyStats {
  totalPurchases: number;
  totalInventoryValue: number;
  activeListings: number;
  employeeCount: number;
  thisMonthSpend: number;
  totalMaterialsProcessed: number;
}

export interface PurchaseOrder {
  id: string;
  listingId: string;
  sellerId: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  deliveredAt?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  category?: string;
}

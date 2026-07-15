// @reloop/admin-dashboard — Admin-specific TypeScript types
// TODO: Extend from @reloop/types when package is built

export type AdminRole = 'super_admin' | 'admin' | 'moderator';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  avatar?: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalPartners: number;
  totalCompanies: number;
  totalPickups: number;
  pendingPickups: number;
  activePickups: number;
  completedPickupsToday: number;
  totalRevenue: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}

export interface Partner {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleType: string;
  serviceAreas: string[];
  rating: number;
  totalPickups: number;
  isActive: boolean;
  joinedAt: string;
}

export interface Company {
  id: string;
  name: string;
  email: string;
  industry: string;
  employeeCount: number;
  isActive: boolean;
  joinedAt: string;
}

export interface Pickup {
  id: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  userId: string;
  partnerId?: string;
  address: string;
  scheduledAt: string;
  completedAt?: string;
  materialTypes: string[];
  estimatedWeight?: number;
  actualWeight?: number;
  earnings?: number;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  status: 'draft' | 'published' | 'archived';
  author: string;
  publishedAt?: string;
  tags: string[];
}

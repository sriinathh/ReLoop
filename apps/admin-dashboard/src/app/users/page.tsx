// @reloop/admin-dashboard — User management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch paginated users from GET /admin/users
// TODO: Add create user modal with react-hook-form + zod
// TODO: Add inline edit/deactivate/delete actions
// TODO: Add search, filters (role, status), and sort

export default function UsersPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="User Management"
        description="View, search, and manage all registered platform users"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Invite User
          </button>
        }
      />

      {/* TODO: Add search + filter bar */}
      <div className="flex gap-3 mb-4">
        <input
          type="search"
          placeholder="Search users..."
          className="flex-1 max-w-xs px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          disabled
        />
        {/* TODO: Add role filter dropdown */}
        {/* TODO: Add status filter */}
      </div>

      {/* TODO: Replace with DataTable component using real user data */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No users yet"
          description="User management table will appear here once the API is connected. You can search, filter, and manage all platform users."
        />
      </div>

      {/* TODO: Add pagination component */}
    </DashboardLayout>
  );
}

// @reloop/admin-dashboard — Partner management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch paginated partners from GET /admin/partners
// TODO: Add approve/suspend/delete partner actions
// TODO: Add partner rating display
// TODO: Add search, filters (status, vehicle type, service area)

export default function PartnersPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Partner Management"
        description="Manage recycling collection partners, approvals, and performance"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Onboard Partner
          </button>
        }
      />

      {/* TODO: Add filter chips: All / Pending Approval / Active / Suspended */}
      <div className="flex gap-2 mb-4">
        {['All', 'Pending Approval', 'Active', 'Suspended'].map((filter) => (
          <button
            key={filter}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* TODO: Replace with partner cards/table from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No partners registered"
          description="Partner management interface will be displayed here. Connect the API to view partner listings, ratings, and performance metrics."
          icon="🤝"
        />
      </div>
    </DashboardLayout>
  );
}

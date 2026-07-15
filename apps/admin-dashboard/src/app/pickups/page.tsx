// @reloop/admin-dashboard — Pickup monitoring page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch pickups with status filters from GET /admin/pickups
// TODO: Add real-time pickup status updates via WebSocket
// TODO: Add manual partner assignment for unassigned pickups
// TODO: Add map view showing pickup locations

type PickupStatus = 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';

const STATUS_FILTERS: { label: string; value: PickupStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Assigned', value: 'assigned' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

const STATUS_COLORS: Record<PickupStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
  assigned: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
  in_progress: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
};

export default function PickupsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Pickup Monitoring"
        description="Real-time view of all pickup requests and their status"
      />

      {/* Status filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {STATUS_FILTERS.map(({ label, value }) => (
          <button
            key={value}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {label}
          </button>
        ))}
      </div>

      {/* TODO: Replace with live pickup table from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No pickups to display"
          description="Pickup monitoring table will appear here. Connect the API to view real-time pickup status, assign partners, and track progress."
          icon="🚛"
        />
      </div>

      {/* Status legend */}
      <div className="mt-4 flex flex-wrap gap-3">
        {(Object.entries(STATUS_COLORS) as [PickupStatus, string][]).map(([status, colorClass]) => (
          <span key={status} className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
            {status.replace('_', ' ')}
          </span>
        ))}
      </div>
    </DashboardLayout>
  );
}

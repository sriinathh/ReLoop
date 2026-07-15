// @reloop/partner-dashboard — Pickups page (available & assigned)
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import type { PickupStatus } from '@/types';

// TODO: Implement useQuery to fetch pickups from GET /partner/pickups
// TODO: Add accept/start/complete pickup actions
// TODO: Add map view to navigate to pickup location
// TODO: Add real-time updates via WebSocket

type TabFilter = 'available' | 'assigned' | 'completed';

const TABS: { label: string; value: TabFilter }[] = [
  { label: 'Available', value: 'available' },
  { label: 'Assigned to Me', value: 'assigned' },
  { label: 'Completed', value: 'completed' },
];

const STATUS_BADGE: Record<PickupStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' },
  assigned: { label: 'Assigned', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' },
  in_progress: { label: 'In Progress', className: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400' },
  completed: { label: 'Completed', className: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' },
  cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' },
};

export default function PickupsPage() {
  const [activeTab, setActiveTab] = useState<TabFilter>('available');

  return (
    <DashboardLayout>
      <PageHeader
        title="Pickups"
        description="View available pickups in your area and manage assigned ones"
      />

      {/* Tab navigation */}
      <div className="flex gap-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit">
        {TABS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setActiveTab(value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === value
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TODO: Replace with pickup cards/list from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title={
            activeTab === 'available'
              ? 'No available pickups nearby'
              : activeTab === 'assigned'
              ? 'No pickups assigned to you'
              : 'No completed pickups yet'
          }
          description={
            activeTab === 'available'
              ? 'Available pickup requests in your service area will appear here. Connect the API to start accepting jobs.'
              : activeTab === 'assigned'
              ? 'Pickups you have accepted will appear here with navigation and completion actions.'
              : 'Your completed pickup history will appear here.'
          }
          icon="🚛"
        />
      </div>
    </DashboardLayout>
  );
}

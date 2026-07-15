// @reloop/admin-dashboard — Support tickets page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch support tickets from GET /admin/support
// TODO: Add ticket detail view / conversation thread
// TODO: Add assign ticket to admin action
// TODO: Add priority escalation and SLA tracking

export default function SupportPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Support Tickets"
        description="Manage and resolve customer and partner support requests"
      />

      {/* TODO: Add priority/status filter tabs */}
      <div className="flex gap-2 mb-6">
        {['All', 'Open', 'In Progress', 'Resolved', 'Urgent'].map((status) => (
          <button
            key={status}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {status}
          </button>
        ))}
      </div>

      {/* TODO: Replace with support ticket table from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No support tickets"
          description="Support ticket management will appear here. Connect the API to view, assign, and resolve customer support requests."
          icon="🎧"
        />
      </div>
    </DashboardLayout>
  );
}

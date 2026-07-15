// @reloop/admin-dashboard — Notification management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch notifications from GET /admin/notifications
// TODO: Add send notification form (target: all/users/partners/companies, type: push/email/sms)
// TODO: Add notification templates
// TODO: Add notification history and delivery status tracking

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Notification Management"
        description="Send and manage notifications to platform users, partners, and companies"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Send Notification
          </button>
        }
      />

      {/* TODO: Add tabs: All / Push / Email / SMS */}
      <div className="flex gap-2 mb-6">
        {['All', 'Push', 'Email', 'SMS', 'In-App'].map((type) => (
          <button
            key={type}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {type}
          </button>
        ))}
      </div>

      {/* TODO: Replace with notification history table from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No notifications sent yet"
          description="Notification management interface will appear here. Send targeted notifications to users, partners, and companies across multiple channels."
          icon="🔔"
        />
      </div>
    </DashboardLayout>
  );
}

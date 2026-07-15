// @reloop/admin-dashboard — Company management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch paginated companies from GET /admin/companies
// TODO: Add company details modal
// TODO: Add activate/suspend company actions
// TODO: Add industry filter and search

export default function CompaniesPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Company Management"
        description="Manage registered companies, subscriptions, and compliance"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Add Company
          </button>
        }
      />

      {/* TODO: Add search and industry filter */}
      <div className="flex gap-3 mb-4">
        <input
          type="search"
          placeholder="Search companies..."
          className="flex-1 max-w-xs px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          disabled
        />
        {/* TODO: Add industry filter select */}
      </div>

      {/* TODO: Replace with company table/cards from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No companies registered"
          description="Company management table will be displayed here. Connect the API to view company listings, employees, and subscription details."
          icon="🏢"
        />
      </div>
    </DashboardLayout>
  );
}

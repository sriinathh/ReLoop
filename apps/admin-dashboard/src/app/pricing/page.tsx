// @reloop/admin-dashboard — Pricing management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch pricing tiers from GET /admin/pricing
// TODO: Add create/edit pricing tier modal with react-hook-form + zod
// TODO: Add material-type specific pricing rules
// TODO: Add pricing history/audit log

export default function PricingPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Pricing Management"
        description="Configure pricing rules, material rates, and partner earnings"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Add Pricing Rule
          </button>
        }
      />

      {/* TODO: Add material category tabs */}
      <div className="flex gap-2 mb-6">
        {['All Materials', 'Plastics', 'Metals', 'Paper', 'Electronics', 'Glass'].map(
          (category) => (
            <button
              key={category}
              className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
            >
              {category}
            </button>
          ),
        )}
      </div>

      {/* TODO: Replace with pricing table from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No pricing rules configured"
          description="Pricing management interface will appear here. Connect the API to configure material rates, partner earnings percentages, and company pricing tiers."
          icon="💰"
        />
      </div>
    </DashboardLayout>
  );
}

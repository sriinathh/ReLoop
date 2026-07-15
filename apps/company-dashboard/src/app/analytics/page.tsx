// @reloop/company-dashboard — Company analytics page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';

// TODO: Implement useQuery to fetch analytics from GET /company/analytics
// TODO: Add date range picker
// TODO: Implement recharts: spend trends, material categories, CO2 savings

function ChartBox({ title }: { title: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <div className="flex items-center justify-center h-48 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500 border border-dashed border-gray-200 dark:border-gray-600">
        Chart — connect recharts
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Analytics" description="Company purchasing trends and environmental impact metrics" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartBox title="Monthly Spend Trend" />
        <ChartBox title="Material Category Breakdown" />
        <ChartBox title="CO₂ Savings Over Time" />
        <ChartBox title="Purchase Order Status Distribution" />
      </div>
    </DashboardLayout>
  );
}

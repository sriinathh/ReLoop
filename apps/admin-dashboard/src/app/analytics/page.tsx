// @reloop/admin-dashboard — Analytics page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';

// TODO: Implement useQuery to fetch analytics data from GET /admin/analytics
// TODO: Add date range picker (e.g. last 7d, 30d, 90d, custom)
// TODO: Implement recharts: LineChart (pickup volume), BarChart (revenue), PieChart (material types)
// TODO: Add CSV export functionality

interface ChartPlaceholderProps {
  readonly title: string;
  readonly description?: string;
}

function ChartPlaceholder({ title, description }: ChartPlaceholderProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>
        {/* TODO: Add export and date range controls per chart */}
      </div>
      {description && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">{description}</p>
      )}
      {/* TODO: Replace with recharts component */}
      <div className="flex items-center justify-center h-52 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500 border border-dashed border-gray-200 dark:border-gray-600">
        Chart — connect recharts
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Analytics"
        description="Platform-wide performance metrics and environmental impact data"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Export CSV
          </button>
        }
      />

      {/* TODO: Add date range picker */}
      <div className="flex gap-2 mb-6">
        {['7 Days', '30 Days', '90 Days', 'This Year', 'Custom'].map((range) => (
          <button
            key={range}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {range}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPlaceholder
          title="Pickup Volume Over Time"
          description="Number of pickups completed per day"
        />
        <ChartPlaceholder
          title="Revenue Breakdown"
          description="Revenue split by channel and material type"
        />
        <ChartPlaceholder
          title="Material Type Distribution"
          description="Composition of recycled materials by weight"
        />
        <ChartPlaceholder
          title="Partner Performance"
          description="Top performing partners by pickup count and ratings"
        />
        <ChartPlaceholder
          title="User Growth"
          description="New user registrations over time"
        />
        <ChartPlaceholder
          title="Environmental Impact"
          description="CO₂ savings and waste diverted from landfill"
        />
      </div>
    </DashboardLayout>
  );
}

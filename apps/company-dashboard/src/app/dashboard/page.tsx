// @reloop/company-dashboard — Company dashboard overview page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import type { CompanyStats } from '@/types';

// TODO: Fetch real data via useQuery from company API
const PLACEHOLDER_STATS: CompanyStats = {
  totalPurchases: 0,
  totalInventoryValue: 0,
  activeListings: 0,
  employeeCount: 0,
  thisMonthSpend: 0,
  totalMaterialsProcessed: 0,
};

interface StatCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly icon: string;
  readonly subtext?: string;
}

function StatCard({ label, value, icon, subtext }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white font-poppins">{value}</p>
      {subtext && <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{subtext}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const stats = PLACEHOLDER_STATS;

  return (
    <DashboardLayout>
      <PageHeader
        title={`${user?.companyName ?? 'Company'} Overview`}
        description="Inventory, purchases, and material processing summary"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard label="Total Purchases" value={stats.totalPurchases} icon="🛒" subtext="All time orders" />
        <StatCard label="Inventory Value" value={`$${stats.totalInventoryValue.toLocaleString()}`} icon="📦" subtext="Current stock value" />
        <StatCard label="Active Listings" value={stats.activeListings} icon="📋" subtext="Open marketplace listings" />
        <StatCard label="Employees" value={stats.employeeCount} icon="👥" subtext="Team members" />
        <StatCard label="This Month Spend" value={`$${stats.thisMonthSpend.toLocaleString()}`} icon="💳" subtext="Materials purchased" />
        <StatCard label="Materials Processed" value={`${stats.totalMaterialsProcessed} kg`} icon="♻️" subtext="Total weight recycled" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Recent Purchases</h2>
          {/* TODO: Fetch recent purchases from API */}
          <div className="flex items-center justify-center h-40 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
            Recent purchases will appear here
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Inventory Breakdown</h2>
          {/* TODO: Implement recharts PieChart for inventory categories */}
          <div className="flex items-center justify-center h-40 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
            Inventory pie chart — connect recharts
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

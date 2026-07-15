// @reloop/admin-dashboard — Dashboard overview page
'use client';

import React from 'react';
import type { Metadata } from 'next';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import type { DashboardStats } from '@/types';

// TODO: Fetch real stats via useQuery from admin API
const PLACEHOLDER_STATS: DashboardStats = {
  totalUsers: 0,
  totalPartners: 0,
  totalCompanies: 0,
  totalPickups: 0,
  pendingPickups: 0,
  activePickups: 0,
  completedPickupsToday: 0,
  totalRevenue: 0,
};

interface StatCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon: string;
  readonly trend?: string;
}

function StatCard({ label, value, description, icon }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="h-10 w-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
          <span className="text-xl">{icon}</span>
        </div>
        {/* TODO: Add trend indicator (+/- %) */}
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white font-poppins">
        {value}
      </p>
      {description && (
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{description}</p>
      )}
    </div>
  );
}

export default function DashboardPage() {
  // TODO: Replace with real data: const { data: stats } = useQuery({ queryKey: ['admin', 'stats'], queryFn: fetchDashboardStats })
  const stats = PLACEHOLDER_STATS;

  return (
    <DashboardLayout>
      <PageHeader
        title="Dashboard"
        description="Platform-wide overview and key metrics"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Users" value={stats.totalUsers} description="Registered users" icon="👥" />
        <StatCard label="Total Partners" value={stats.totalPartners} description="Active collectors" icon="🤝" />
        <StatCard label="Total Companies" value={stats.totalCompanies} description="Registered companies" icon="🏢" />
        <StatCard label="Total Pickups" value={stats.totalPickups} description="All time" icon="🚛" />
        <StatCard label="Active Pickups" value={stats.activePickups} description="In progress now" icon="⚡" />
        <StatCard label="Pending Pickups" value={stats.pendingPickups} description="Awaiting assignment" icon="⏳" />
        <StatCard label="Completed Today" value={stats.completedPickupsToday} description="Today's completions" icon="✅" />
        <StatCard label="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} description="All time revenue" icon="💰" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Pickup Volume (Last 30 Days)
          </h2>
          {/* TODO: Implement recharts LineChart — connect to analytics API */}
          <div className="flex items-center justify-center h-48 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
            Line chart — connect recharts
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Revenue Breakdown
          </h2>
          {/* TODO: Implement recharts BarChart */}
          <div className="flex items-center justify-center h-48 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
            Bar chart — connect recharts
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h2>
        {/* TODO: Implement activity feed from API */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
            >
              <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center text-sm">
                ♻️
              </div>
              <div className="flex-1">
                <div className="h-3 w-48 bg-gray-200 dark:bg-gray-600 rounded animate-pulse" />
                <div className="h-2 w-24 bg-gray-100 dark:bg-gray-700 rounded animate-pulse mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

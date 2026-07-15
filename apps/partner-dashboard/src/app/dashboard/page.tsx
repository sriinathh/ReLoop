// @reloop/partner-dashboard — Partner dashboard overview page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import type { EarningsSummary } from '@/types';

// TODO: Fetch real data via useQuery from partner API
const PLACEHOLDER_EARNINGS: EarningsSummary = {
  totalEarnings: 0,
  pendingWithdrawal: 0,
  thisMonthEarnings: 0,
  lastMonthEarnings: 0,
  totalPickups: 0,
  rating: 0,
};

interface SummaryCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly icon: string;
  readonly subtext?: string;
  readonly highlight?: boolean;
}

function SummaryCard({ label, value, icon, subtext, highlight }: SummaryCardProps) {
  return (
    <div
      className={`rounded-xl p-6 shadow-sm border ${
        highlight
          ? 'bg-primary-500 border-primary-600 text-white'
          : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className={`text-sm ${highlight ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'}`}>
        {label}
      </p>
      <p className={`mt-1 text-2xl font-bold font-poppins ${highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {value}
      </p>
      {subtext && (
        <p className={`mt-1 text-xs ${highlight ? 'text-primary-100' : 'text-gray-400 dark:text-gray-500'}`}>
          {subtext}
        </p>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  // TODO: const { data: earnings } = useQuery({ queryKey: ['partner', 'earnings'], queryFn: fetchEarningsSummary })
  const earnings = PLACEHOLDER_EARNINGS;

  return (
    <DashboardLayout>
      <PageHeader
        title={`Welcome back, ${user?.name ?? 'Partner'} 👋`}
        description="Here's your performance overview for today"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <SummaryCard
          label="Total Earnings"
          value={`$${earnings.totalEarnings.toFixed(2)}`}
          icon="💰"
          subtext="All time"
          highlight
        />
        <SummaryCard
          label="This Month"
          value={`$${earnings.thisMonthEarnings.toFixed(2)}`}
          icon="📅"
          subtext={`Last month: $${earnings.lastMonthEarnings.toFixed(2)}`}
        />
        <SummaryCard
          label="Pending Withdrawal"
          value={`$${earnings.pendingWithdrawal.toFixed(2)}`}
          icon="🏦"
          subtext="Available to withdraw"
        />
        <SummaryCard
          label="Total Pickups"
          value={earnings.totalPickups}
          icon="🚛"
          subtext="Completed pickups"
        />
        <SummaryCard
          label="Your Rating"
          value={`${earnings.rating.toFixed(1)} ⭐`}
          icon="⭐"
          subtext="Average customer rating"
        />
        {/* TODO: Add "Pickups Today" stat from real API */}
      </div>

      {/* Today's Pickups */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            Today&apos;s Assigned Pickups
          </h2>
          <a href="/pickups" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
            View all →
          </a>
        </div>
        {/* TODO: Fetch and display today's pickups from API */}
        <div className="flex items-center justify-center h-32 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
          No pickups assigned yet today
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Earnings Trend (Last 30 Days)
        </h2>
        {/* TODO: Implement recharts LineChart */}
        <div className="flex items-center justify-center h-48 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
          Earnings chart — connect recharts
        </div>
      </div>
    </DashboardLayout>
  );
}

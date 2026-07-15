// @reloop/partner-dashboard — Earnings history and withdrawal page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch earnings data from GET /partner/earnings
// TODO: Add withdrawal request form with bank account selection
// TODO: Add earnings history table with pickup breakdown
// TODO: Implement recharts BarChart for monthly earnings

export default function EarningsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Earnings"
        description="Track your earnings, request withdrawals, and view payment history"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            Request Withdrawal
          </button>
        }
      />

      {/* Earnings summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Available Balance', value: '$0.00', icon: '💳', highlight: true },
          { label: 'This Month', value: '$0.00', icon: '📅', highlight: false },
          { label: 'All Time Earnings', value: '$0.00', icon: '💰', highlight: false },
        ].map(({ label, value, icon, highlight }) => (
          <div
            key={label}
            className={`rounded-xl p-6 shadow-sm border ${
              highlight
                ? 'bg-primary-500 border-primary-600'
                : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
            }`}
          >
            <span className="text-2xl mb-2 block">{icon}</span>
            <p className={`text-sm ${highlight ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'}`}>
              {label}
            </p>
            <p className={`mt-1 text-2xl font-bold font-poppins ${highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              {value}
            </p>
            {/* TODO: Connect to real earnings data */}
          </div>
        ))}
      </div>

      {/* Monthly chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Monthly Earnings Overview
        </h2>
        {/* TODO: Implement recharts BarChart with monthly data */}
        <div className="flex items-center justify-center h-48 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-400 dark:text-gray-500">
          Earnings bar chart — connect recharts
        </div>
      </div>

      {/* Transaction history */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            Transaction History
          </h2>
        </div>
        <EmptyState
          title="No transactions yet"
          description="Your earnings and withdrawal history will appear here once you complete your first pickup."
          icon="💳"
        />
      </div>
    </DashboardLayout>
  );
}

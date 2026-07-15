// @reloop/company-dashboard — Inventory management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch inventory from GET /company/inventory
// TODO: Add add/edit/remove inventory item actions
// TODO: Add bulk import via CSV
// TODO: Add low-stock alerts

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Inventory Management"
        description="Track and manage your recyclable materials inventory"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Add Item
          </button>
        }
      />
      <div className="flex gap-2 mb-4">
        <input type="search" placeholder="Search inventory..." disabled
          className="flex-1 max-w-xs px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState title="No inventory items" description="Your material inventory will appear here. Add items manually or import via CSV." icon="📦" />
      </div>
    </DashboardLayout>
  );
}

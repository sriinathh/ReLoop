// @reloop/company-dashboard — Recyclable materials marketplace page
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch marketplace listings from GET /company/marketplace
// TODO: Add search, category filter, price range, location filter
// TODO: Add purchase order creation with quantity selection and confirmation
// TODO: Add listing detail modal with seller info

const CATEGORIES = ['All', 'Plastics', 'Metals', 'Paper', 'Electronics', 'Glass', 'Other'];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  return (
    <DashboardLayout>
      <PageHeader
        title="Marketplace"
        description="Browse and purchase recyclable materials from verified collectors"
      />
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${activeCategory === cat ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300'}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState title="No listings available" description="Recyclable material listings from verified partners will appear here. Connect the API to browse and purchase materials." icon="🛒" />
      </div>
    </DashboardLayout>
  );
}

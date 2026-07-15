// @reloop/admin-dashboard — Blog/CMS management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

// TODO: Implement useQuery to fetch blog posts from GET /admin/blog
// TODO: Add rich text editor (e.g. TipTap or Quill) for post creation
// TODO: Add publish/draft/archive actions
// TODO: Add SEO metadata fields (title, description, OG image)

export default function BlogPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Blog & CMS"
        description="Create, manage, and publish blog posts and content"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            + New Post
          </button>
        }
      />

      {/* TODO: Add status filter: All / Draft / Published / Archived */}
      <div className="flex gap-2 mb-6">
        {['All', 'Draft', 'Published', 'Archived'].map((status) => (
          <button
            key={status}
            className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {status}
          </button>
        ))}
      </div>

      {/* TODO: Replace with blog post table/grid from API */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState
          title="No blog posts yet"
          description="Blog CMS will appear here. Create and manage blog posts, articles, and content for the ReLoop website."
          icon="📝"
        />
      </div>
    </DashboardLayout>
  );
}

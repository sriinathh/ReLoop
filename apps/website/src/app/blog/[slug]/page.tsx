// @reloop/website — Blog post detail page
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

interface BlogDetailPageProps {
  params: { slug: string };
}

// TODO: Implement generateStaticParams for SSG with all blog slugs
// TODO: Fetch blog post from GET /public/blog/:slug
// TODO: Add reading progress bar (framer-motion)
// TODO: Add social share buttons
// TODO: Add related posts section
// TODO: Add estimated reading time calculation

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  // TODO: Fetch actual post metadata from API using params.slug
  return {
    title: `Article | ReLoop Blog`,
    description: 'Read this article on the ReLoop blog about recycling and sustainability.',
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      <article className="pt-28 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-emerald-600 dark:hover:text-emerald-400 mb-10 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>

        {/* TODO: Replace skeleton with real post content fetched from API */}
        {/* Post header skeleton */}
        <div className="mb-10">
          <div className="h-5 w-20 bg-emerald-100 dark:bg-emerald-900/20 rounded-full mb-6 animate-pulse" />
          <div className="space-y-3 mb-6">
            <div className="h-9 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
            <div className="h-9 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse w-4/5" />
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-800 animate-pulse" />
              <div className="h-3 w-20 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
            </div>
            <span>·</span>
            <div className="h-3 w-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
            <span>·</span>
            <div className="h-3 w-12 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
          </div>
        </div>

        {/* Cover image skeleton */}
        <div className="h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl mb-10 animate-pulse" />

        {/* Content skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`h-3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse ${
                i % 4 === 0 ? 'w-full' : i % 4 === 1 ? 'w-11/12' : i % 4 === 2 ? 'w-5/6' : 'w-3/4'
              }`}
            />
          ))}
        </div>

        {/* Debug info */}
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            Route slug:{' '}
            <code className="bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded font-mono">
              {params.slug}
            </code>
            {' '}— TODO: Connect to GET /public/blog/{'{'}slug{'}'} API
          </p>
        </div>
      </article>

      <Footer />
    </div>
  );
}

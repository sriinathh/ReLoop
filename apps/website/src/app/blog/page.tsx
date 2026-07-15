// @reloop/website — Blog listing page
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import type { BlogPost } from '@/types';

export const metadata: Metadata = {
  title: 'Blog | ReLoop',
  description: 'Latest insights on recycling, sustainability, and the circular economy from the ReLoop team.',
};

// TODO: Fetch blog posts from GET /public/blog?page=1&limit=9
const POSTS: BlogPost[] = [];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      <section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white font-poppins mb-4">
              Insights & Stories
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Latest thinking on recycling, sustainability, and building a circular economy.
            </p>
          </div>

          {POSTS.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                  <div className="h-48 bg-gray-100 dark:bg-gray-800 animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 w-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {POSTS.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}
                  className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md hover:border-emerald-100 transition-all">
                  {post.coverImage && (
                    <div className="h-48 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                      <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-2">{post.category}</p>
                    <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-2 font-poppins group-hover:text-emerald-600 transition-colors">{post.title}</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                      <span>{post.author.name}</span>
                      <span>·</span>
                      <span>{post.readingTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* TODO: Add pagination */}
        </div>
      </section>

      <Footer />
    </div>
  );
}

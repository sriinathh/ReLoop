// @reloop/website — About page
import React from 'react';
import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'About ReLoop',
  description: 'Learn about ReLoop — our mission, vision, and the team building a sustainable recycling future.',
};

// TODO: Fetch team members, milestones from CMS/API

const MISSION_POINTS = [
  { icon: '🌍', title: 'Environmental Impact', description: 'We believe every ton of recycled material is a step toward a healthier planet.' },
  { icon: '🤝', title: 'Community First', description: 'We empower local recycling partners and connect them with the businesses that need them.' },
  { icon: '🔬', title: 'Technology Driven', description: 'AI and data science power our matching algorithms, making recycling faster and smarter.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-6">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white font-poppins mb-6">
            Building a{' '}
            <span className="text-emerald-500">sustainable future</span>{' '}
            through smart recycling
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            ReLoop was founded with a simple belief: recycling should be easy, profitable, and impactful for everyone involved — from individual households to large enterprises.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-poppins text-center mb-12">
            Our Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MISSION_POINTS.map((point) => (
              <div key={point.title} className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                <div className="text-4xl mb-4">{point.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 font-poppins">{point.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team placeholder */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-poppins mb-4">Meet the Team</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12">The passionate people building ReLoop</p>
          {/* TODO: Fetch and display team members from CMS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="text-center">
                <div className="h-20 w-20 rounded-full bg-gray-200 dark:bg-gray-700 mx-auto mb-3 animate-pulse" />
                <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-1 animate-pulse" />
                <div className="h-2 w-16 bg-gray-100 dark:bg-gray-800 rounded mx-auto animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

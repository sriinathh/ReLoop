// @reloop/website — Marketing homepage with hero, features, how-it-works, stats, testimonials, CTA
import React from 'react';
import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import type { HeroStat, Feature, HowItWorksStep, Testimonial } from '@/types';

export const metadata: Metadata = {
  title: 'ReLoop — Transform Waste into Value',
  description:
    'ReLoop connects businesses with certified recycling partners through AI-powered matching, creating a seamless circular economy.',
};

// TODO: Fetch dynamic stats from GET /public/stats
const HERO_STATS: HeroStat[] = [
  { label: 'Tons Recycled', value: '0+', description: 'And counting' },
  { label: 'Partner Collectors', value: '0+', description: 'Active partners' },
  { label: 'Companies Served', value: '0+', description: 'Across industries' },
  { label: 'CO₂ Saved', value: '0 kg', description: 'Environmental impact' },
];

const FEATURES: Feature[] = [
  { icon: '🤖', title: 'AI-Powered Matching', description: 'Our intelligent algorithm instantly matches recyclable materials with the right buyers and collectors.' },
  { icon: '📍', title: 'Smart Pickup Scheduling', description: 'Schedule pickups with precision — our verified partners arrive on time, every time, anywhere.' },
  { icon: '📊', title: 'Real-Time Analytics', description: 'Track your environmental impact and recycling performance with detailed, actionable dashboards.' },
  { icon: '🔒', title: 'Secure Transactions', description: 'Enterprise-grade security for all your recycling transactions and sensitive business data.' },
  { icon: '♻️', title: 'Full Traceability', description: 'Track your materials from collection through final processing with complete transparency.' },
  { icon: '🌍', title: 'Environmental Impact', description: 'Measure and report your carbon footprint reduction and ESG sustainability metrics in real time.' },
];

const HOW_IT_WORKS: HowItWorksStep[] = [
  { step: '01', title: 'Register Your Business', description: 'Sign up as a company or recycling partner and complete your verified profile in minutes.' },
  { step: '02', title: 'List or Browse Materials', description: 'Companies list recyclables; partners and buyers browse available materials by category and location.' },
  { step: '03', title: 'Schedule a Pickup', description: 'Book a convenient pickup time. Our AI matches you with the nearest verified partner.' },
  { step: '04', title: 'Track & Get Paid', description: 'Monitor your pickup in real-time and receive automated payment upon verified completion.' },
];

// TODO: Fetch from GET /public/testimonials
const TESTIMONIALS: Testimonial[] = [];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* ─────────────────── HERO ─────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-28 pb-24">
        {/* Decorative blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-emerald-200/40 dark:bg-emerald-800/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-teal-200/40 dark:bg-teal-800/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-emerald-100/30 dark:bg-emerald-900/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-8">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            AI-Powered Smart Recycling Platform
          </span>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-[1.1] mb-6 font-poppins">
            Transform{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">
              Waste
            </span>{' '}
            into Value
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            ReLoop connects businesses with certified recycling partners through
            AI-powered matching — creating a seamless circular economy for a
            sustainable future.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-all duration-200 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
            >
              Get Started Free
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold text-lg transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:-translate-y-0.5"
            >
              Learn More
            </a>
          </div>

          {/* Social proof */}
          <p className="mt-8 text-xs text-gray-400 dark:text-gray-600">
            Trusted by enterprises across manufacturing, retail, and logistics industries
          </p>
        </div>
      </section>

      {/* ─────────────────── STATS ─────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-emerald-500 font-poppins tabular-nums">
                  {/* TODO: Animate count-up with framer-motion */}
                  {stat.value}
                </p>
                <p className="mt-1 text-base font-semibold text-gray-900 dark:text-white">
                  {stat.label}
                </p>
                {stat.description && (
                  <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── FEATURES ─────────────────── */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
              Why ReLoop?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-poppins mb-4">
              Everything you need to{' '}
              <span className="text-emerald-500">recycle smarter</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              ReLoop provides enterprise-grade tools to manage your recycling operations efficiently and sustainably.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md hover:border-emerald-100 dark:hover:border-emerald-900/50 transition-all duration-200"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2 font-poppins">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── HOW IT WORKS ─────────────────── */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
              Simple Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-poppins mb-4">
              How <span className="text-emerald-500">ReLoop</span> works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Four simple steps to start transforming your waste management and environmental impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {HOW_IT_WORKS.map((step, index) => (
              <div key={step.step} className="text-center">
                {/* Step circle */}
                <div className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-900/20 border-2 border-emerald-200 dark:border-emerald-800 mb-6 mx-auto">
                  <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-poppins">
                    {step.step}
                  </span>
                  {index < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 w-[calc(100%+16px)] h-px bg-emerald-100 dark:bg-emerald-900/50" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 font-poppins">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── TESTIMONIALS ─────────────────── */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
              Customer Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-poppins mb-4">
              Trusted by{' '}
              <span className="text-emerald-500">industry leaders</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              See what our customers say about their experience with ReLoop.
            </p>
          </div>

          {TESTIMONIALS.length === 0 ? (
            // Placeholder testimonial cards
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <span key={s} className="text-yellow-400 text-sm">⭐</span>
                    ))}
                  </div>
                  {/* TODO: Replace with real testimonial content from API */}
                  <div className="space-y-2 mb-6">
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse w-5/6" />
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse w-4/6" />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 animate-pulse" />
                    <div>
                      <div className="h-3 w-24 bg-gray-100 dark:bg-gray-800 rounded animate-pulse mb-1" />
                      <div className="h-2 w-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center text-sm font-semibold text-emerald-700">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────── CTA ─────────────────── */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-700 dark:to-teal-800">
        {/* Decorative */}
        <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-poppins mb-6">
            Ready to start recycling smarter?
          </h2>
          <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of businesses making a real difference. Get started with
            ReLoop today — it&apos;s free to begin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-emerald-700 font-semibold text-lg hover:bg-emerald-50 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              Start for Free
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              Learn More
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-emerald-100">
            {['No credit card required', 'Free onboarding support', 'Cancel anytime'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <svg className="h-4 w-4 text-emerald-200" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

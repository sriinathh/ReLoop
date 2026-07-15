// @reloop/website — Contact page
'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import type { ContactFormData } from '@/types';

// TODO: Implement form submission to POST /public/contact with react-hook-form + zod
// TODO: Add reCAPTCHA protection
// TODO: Send confirmation email

const CONTACT_OPTIONS = [
  { label: '🏢 For Companies', description: 'Set up a recycling program', value: 'company' as const },
  { label: '🚛 Become a Partner', description: 'Join as a collection partner', value: 'partner' as const },
  { label: '🎧 Support', description: 'Get help with your account', value: 'support' as const },
  { label: '📰 Press', description: 'Media and press inquiries', value: 'press' as const },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [contactType, setContactType] = useState<ContactFormData['type']>('general');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Call POST /public/contact with form data
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      <section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white font-poppins mb-4">Get in Touch</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We would love to hear from you. Choose the right option and we will get back to you within 24 hours.
            </p>
          </div>

          {/* Contact type selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
            {CONTACT_OPTIONS.map((opt) => (
              <button key={opt.value} onClick={() => setContactType(opt.value)}
                className={`p-4 rounded-xl border text-left transition-all ${contactType === opt.value ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-emerald-200'}`}>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{opt.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{opt.description}</p>
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="text-center py-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
                <div className="text-5xl mb-4">✅</div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Message sent!</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">We will get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-sm text-emerald-600 hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full name</label>
                    <input type="text" name="name" required placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
                    <input type="email" name="email" required placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company (optional)</label>
                  <input type="text" name="company" placeholder="Acme Corp"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject</label>
                  <input type="text" name="subject" required placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message</label>
                  <textarea name="message" required rows={5} placeholder="Tell us more about your needs..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none" />
                </div>
                <button type="submit"
                  className="w-full px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors shadow-sm">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

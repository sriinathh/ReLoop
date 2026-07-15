// @reloop/partner-dashboard — Partner profile page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { useAuth } from '@/hooks/useAuth';

// TODO: Implement profile form with react-hook-form + zod
// TODO: Fetch profile from GET /partner/profile
// TODO: Add PUT /partner/profile for updates
// TODO: Add vehicle information management
// TODO: Add service area selection (map-based)
// TODO: Add document upload (license, insurance) via Cloudinary

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <PageHeader
        title="My Profile"
        description="Manage your personal information, vehicle details, and service areas"
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
            Save Changes
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar + Rating */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary-500 text-white text-3xl font-bold mb-4">
            {user?.name?.charAt(0).toUpperCase() ?? 'P'}
          </div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{user?.name ?? 'Partner Name'}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user?.role ?? 'Partner'}</p>
          <div className="mt-4 flex items-center justify-center gap-1">
            <span className="text-yellow-400 text-lg">⭐</span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">{user?.rating?.toFixed(1) ?? '—'}</span>
            <span className="text-xs text-gray-400">rating</span>
          </div>
          {/* TODO: Add avatar upload button */}
          <button className="mt-4 text-xs text-primary-600 dark:text-primary-400 hover:underline">
            Change Photo
          </button>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', placeholder: user?.name ?? 'Your full name', type: 'text' },
                { label: 'Email', placeholder: user?.email ?? 'your@email.com', type: 'email' },
                { label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
              ].map(({ label, placeholder, type }) => (
                <div key={label}>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {label}
                  </label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    disabled
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 placeholder-gray-400"
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">TODO: Connect to profile update API</p>
          </div>

          {/* Vehicle Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
              Vehicle Information
            </h3>
            {/* TODO: Vehicle type select, plate number, capacity */}
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Vehicle details form will be implemented here.
            </p>
          </div>

          {/* Service Areas */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
              Service Areas
            </h3>
            {/* TODO: Map-based service area selection */}
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Service area map selector will be implemented here.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

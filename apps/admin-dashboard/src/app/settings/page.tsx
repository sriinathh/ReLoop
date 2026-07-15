// @reloop/admin-dashboard — Admin settings page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';

// TODO: Implement settings form with react-hook-form + zod
// TODO: Add platform settings: site name, contact email, maintenance mode
// TODO: Add security settings: session timeout, 2FA enforcement
// TODO: Add integrations: Cloudinary, payment gateway, email provider

interface SettingsSectionProps {
  readonly title: string;
  readonly description: string;
  readonly children: React.ReactNode;
}

function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Settings"
        description="Configure platform-wide settings, integrations, and preferences"
      />

      <div className="space-y-6 max-w-3xl">
        <SettingsSection
          title="Platform Settings"
          description="General platform configuration"
        >
          {/* TODO: Platform name, description, logo, contact email */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Platform Name
              </label>
              <input
                type="text"
                defaultValue="ReLoop"
                disabled
                className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
              />
              <p className="mt-1 text-xs text-gray-400">TODO: Connect to settings API</p>
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Security Settings"
          description="Authentication and security configuration"
        >
          {/* TODO: Session timeout, 2FA settings, IP whitelist */}
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Security configuration will be implemented here.
          </p>
        </SettingsSection>

        <SettingsSection
          title="Email & Notifications"
          description="Configure email provider and notification defaults"
        >
          {/* TODO: SMTP settings, notification templates */}
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Email and notification settings will be configured here.
          </p>
        </SettingsSection>

        <SettingsSection
          title="Integrations"
          description="Third-party service connections"
        >
          {/* TODO: Cloudinary, Stripe/payment, Google Maps, Firebase FCM */}
          <div className="space-y-3">
            {['Cloudinary (Media)', 'Payment Gateway', 'Google Maps API', 'Firebase FCM'].map(
              (integration) => (
                <div
                  key={integration}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <span className="text-sm text-gray-700 dark:text-gray-300">{integration}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Not configured</span>
                </div>
              ),
            )}
          </div>
        </SettingsSection>
      </div>
    </DashboardLayout>
  );
}

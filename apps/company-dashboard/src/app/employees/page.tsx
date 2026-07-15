// @reloop/company-dashboard — Employee management page
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { useAuth } from '@/hooks/useAuth';

// TODO: Implement useQuery to fetch employees from GET /company/employees
// TODO: Add invite employee form (company_admin only)
// TODO: Add role change and deactivate actions

export default function EmployeesPage() {
  const { isAdmin } = useAuth();
  return (
    <DashboardLayout>
      <PageHeader
        title="Employee Management"
        description="Manage team members and their access levels"
        actions={
          isAdmin ? (
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
              + Invite Employee
            </button>
          ) : undefined
        }
      />
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <EmptyState title="No employees yet" description="Team member management will appear here. Admins can invite employees and manage their roles." icon="👥" />
      </div>
    </DashboardLayout>
  );
}

// @reloop/admin-dashboard — Dashboard header
'use client';

import React from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { toggleSidebar } from '@/store/slices/ui.slice';
import { useAuth } from '@/hooks/useAuth';

// TODO: Replace text icons with @mui/icons-material components
// TODO: Add breadcrumb navigation component
// TODO: Add search command palette (cmd+k)

export function Header() {
  const dispatch = useAppDispatch();
  const notificationCount = useAppSelector((state) => state.ui.notificationCount);
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shrink-0">
      {/* Left: Sidebar toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle sidebar"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        {/* TODO: Breadcrumb component */}
      </div>

      {/* Right: Notifications + User menu */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label={`Notifications${notificationCount > 0 ? ` (${notificationCount})` : ''}`}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          {notificationCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-red-500 text-xs text-white flex items-center justify-center font-medium">
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

        {/* User avatar + name */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center shrink-0">
            <span className="text-white text-sm font-semibold">
              {user?.name?.charAt(0).toUpperCase() ?? 'A'}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900 dark:text-white leading-tight">
              {user?.name ?? 'Admin User'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight capitalize">
              {user?.role?.replace('_', ' ') ?? 'Administrator'}
            </p>
          </div>
          {/* TODO: Add dropdown menu with profile, settings, logout options */}
          <button
            onClick={logout}
            className="ml-1 text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            title="Sign out"
          >
            ↩
          </button>
        </div>
      </div>
    </header>
  );
}

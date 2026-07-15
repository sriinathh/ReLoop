// @reloop/admin-dashboard — Dashboard sidebar navigation
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// TODO: Replace emoji icons with @mui/icons-material or @reloop/ui icon set
interface NavItem {
  label: string;
  href: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { label: 'Users', href: '/users', icon: '👥' },
  { label: 'Partners', href: '/partners', icon: '🤝' },
  { label: 'Companies', href: '/companies', icon: '🏢' },
  { label: 'Pickups', href: '/pickups', icon: '🚛' },
  { label: 'Pricing', href: '/pricing', icon: '💰' },
  { label: 'Analytics', href: '/analytics', icon: '📈' },
  { label: 'Notifications', href: '/notifications', icon: '🔔' },
  { label: 'Support', href: '/support', icon: '🎧' },
  { label: 'Blog', href: '/blog', icon: '📝' },
  { label: 'Settings', href: '/settings', icon: '⚙️' },
];

interface SidebarProps {
  readonly isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`
        flex flex-col h-full bg-white dark:bg-gray-900
        border-r border-gray-200 dark:border-gray-800
        transition-all duration-300 ease-in-out shrink-0
        ${isOpen ? 'w-64' : 'w-16'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="h-8 w-8 shrink-0 rounded-full bg-primary-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold">R</span>
          </div>
          {isOpen && (
            <span className="font-semibold text-gray-900 dark:text-white font-poppins whitespace-nowrap">
              ReLoop Admin
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={!isOpen ? item.label : undefined}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    transition-colors duration-150
                    ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                    }
                  `}
                >
                  <span className="text-base shrink-0">{item.icon}</span>
                  {isOpen && <span className="truncate">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 shrink-0">
          <p className="text-xs text-gray-400 dark:text-gray-600">ReLoop v1.0.0</p>
        </div>
      )}
    </aside>
  );
}

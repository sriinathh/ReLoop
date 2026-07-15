// @reloop/ui — PageHeader component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
  icon,
  className,
}: PageHeaderProps) {
  // TODO: implement page header with breadcrumbs + action slot.
  return null as unknown as JSX.Element;
}

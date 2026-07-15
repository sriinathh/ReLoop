// @reloop/ui — EmptyState component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  size = 'md',
  className,
}: EmptyStateProps) {
  // TODO: implement illustrated empty state with ReLoop branding.
  return null as unknown as JSX.Element;
}

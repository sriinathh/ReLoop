// @reloop/ui — Badge component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  color?: 'primary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';
  variant?: 'solid' | 'soft' | 'outline';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export function Badge({
  children,
  color = 'primary',
  variant = 'soft',
  size = 'md',
  dot = false,
  className,
}: BadgeProps) {
  // TODO: implement with MUI Chip/Badge + ReLoop color tokens.
  return null as unknown as JSX.Element;
}

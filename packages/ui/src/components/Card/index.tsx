// @reloop/ui — Card component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  variant?: 'elevated' | 'outlined' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  header?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Card({
  children,
  variant = 'elevated',
  padding = 'md',
  header,
  footer,
  onClick,
  className,
}: CardProps) {
  // TODO: implement with MUI Card + ReLoop elevation tokens.
  return null as unknown as JSX.Element;
}

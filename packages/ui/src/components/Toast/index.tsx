// @reloop/ui — Toast component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface ToastProps {
  id: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
  action?: ReactNode;
  onDismiss?: (id: string) => void;
  className?: string;
}

export function Toast({
  id,
  type = 'info',
  title,
  description,
  duration = 4000,
  action,
  onDismiss,
  className,
}: ToastProps) {
  // TODO: implement with MUI Snackbar/Alert + ReLoop color tokens.
  return null as unknown as JSX.Element;
}

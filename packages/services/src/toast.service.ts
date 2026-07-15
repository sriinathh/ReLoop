// @reloop/services — Imperative toast notification service

export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * A single toast to display. `id` is optional on input; implementations may
 * generate one when omitted.
 */
export interface ToastMessage {
  id?: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

export interface ToastService {
  show(msg: ToastMessage): void;
  dismiss(id: string): void;
  dismissAll(): void;
}

/**
 * Creates a stub toast service. Wire this to a UI toast provider
 * (e.g. `@reloop/ui` Toast) in a later phase.
 */
export function createToastService(): ToastService {
  return {
    show(msg: ToastMessage): void {
      // TODO: enqueue toast in the active toast provider.
    },
    dismiss(id: string): void {
      // TODO: dismiss the toast identified by `id`.
    },
    dismissAll(): void {
      // TODO: clear all active toasts.
    },
  };
}

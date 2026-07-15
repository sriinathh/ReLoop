// @reloop/services — Analytics service contract + no-op stub

/**
 * A single analytics event with an arbitrary, typed property bag.
 */
export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, unknown>;
  timestamp?: number;
}

/**
 * Provider-agnostic analytics contract (Segment / PostHog / Amplitude, etc.).
 */
export interface AnalyticsService {
  track(event: string, properties?: Record<string, unknown>): void;
  identify(userId: string, traits?: Record<string, unknown>): void;
  page(name: string): void;
}

/**
 * Creates a no-op analytics service. Replace with a real provider adapter in a
 * later phase; the interface stays stable.
 */
export function createAnalyticsService(): AnalyticsService {
  return {
    track(event: string, properties?: Record<string, unknown>): void {
      // TODO: forward to analytics provider.
    },
    identify(userId: string, traits?: Record<string, unknown>): void {
      // TODO: associate the current session with `userId`.
    },
    page(name: string): void {
      // TODO: record a page/screen view.
    },
  };
}

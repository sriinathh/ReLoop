// @reloop/services — Push notification service contract + stub

/**
 * Normalized push notification payload delivered to registered handlers.
 */
export interface PushNotificationPayload {
  title: string;
  body: string;
  data?: Record<string, string>;
  imageUrl?: string;
  deepLink?: string;
}

/**
 * Provider-agnostic push notification contract (FCM / APNs / web push).
 */
export interface NotificationService {
  requestPermission(): Promise<boolean>;
  getToken(): Promise<string | null>;
  onMessage(callback: (payload: PushNotificationPayload) => void): () => void;
}

/**
 * Creates a stub notification service. Methods resolve to safe defaults and the
 * subscription returns a no-op unsubscribe function.
 */
export function createNotificationService(): NotificationService {
  return {
    async requestPermission(): Promise<boolean> {
      // TODO: request OS/browser notification permission.
      return false;
    },
    async getToken(): Promise<string | null> {
      // TODO: retrieve the device push token from the provider.
      return null;
    },
    onMessage(
      callback: (payload: PushNotificationPayload) => void,
    ): () => void {
      // TODO: subscribe to foreground push messages.
      return () => {
        // no-op unsubscribe
      };
    },
  };
}

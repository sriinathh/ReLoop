// @reloop/services — Key/value storage abstraction + web (localStorage) impl

/**
 * Minimal Web Storage surface. Declared locally so this package does not
 * require the DOM lib; the web implementation resolves the real
 * `localStorage` at runtime via `globalThis`.
 */
interface WebStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear(): void;
}

/**
 * Platform-agnostic, strongly-typed key/value storage contract. Concrete
 * implementations back this with `localStorage` (web), `AsyncStorage`
 * (React Native), or an in-memory store (tests).
 */
export abstract class StorageService {
  abstract get<T>(key: string): T | null;
  abstract set(key: string, value: unknown): void;
  abstract remove(key: string): void;
  abstract clear(): void;
}

class WebStorageService extends StorageService {
  private readonly store: WebStorageLike | null;

  constructor() {
    super();
    const globalStore = (
      globalThis as { localStorage?: WebStorageLike }
    ).localStorage;
    this.store = globalStore ?? null;
  }

  get<T>(key: string): T | null {
    if (!this.store) {
      return null;
    }
    const raw = this.store.getItem(key);
    if (raw === null) {
      return null;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      // TODO: log deserialization failures via analytics service.
      return null;
    }
  }

  set(key: string, value: unknown): void {
    if (!this.store) {
      return;
    }
    try {
      this.store.setItem(key, JSON.stringify(value));
    } catch {
      // TODO: surface quota / serialization errors.
    }
  }

  remove(key: string): void {
    this.store?.removeItem(key);
  }

  clear(): void {
    this.store?.clear();
  }
}

/**
 * Creates a `StorageService` backed by the browser's `localStorage`.
 * Safely no-ops when storage is unavailable (e.g. SSR).
 */
export function createWebStorageService(): StorageService {
  return new WebStorageService();
}

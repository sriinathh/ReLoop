// @reloop/hooks — useLocalStorage: SSR-safe localStorage-backed state

import { useCallback, useEffect, useState } from 'react';

/**
 * Persists a JSON-serializable value in `localStorage` under `key`.
 * Returns a `[value, setValue, remove]` tuple. SSR-safe: reads are guarded so
 * the hook falls back to `defaultValue` when `window` is unavailable.
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
): [T, (value: T) => void, () => void] {
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  }, [key, defaultValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T) => {
      setStoredValue(value);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
          // TODO: surface persistence failures (e.g. quota exceeded).
        }
      }
    },
    [key],
  );

  const remove = useCallback(() => {
    setStoredValue(defaultValue);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // TODO: surface removal failures.
      }
    }
  }, [key, defaultValue]);

  useEffect(() => {
    setStoredValue(readValue());
  }, [readValue]);

  return [storedValue, setValue, remove];
}

// @reloop/hooks — useThrottle: rate-limit a value's propagation

import { useEffect, useRef, useState } from 'react';

/**
 * Returns a throttled copy of `value` that updates at most once every
 * `limit`ms, guaranteeing the trailing value is eventually emitted.
 */
export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef<number>(Date.now());

  useEffect(() => {
    const elapsed = Date.now() - lastRan.current;
    const remaining = Math.max(limit - elapsed, 0);

    const timer = setTimeout(() => {
      setThrottledValue(value);
      lastRan.current = Date.now();
    }, remaining);

    return () => clearTimeout(timer);
  }, [value, limit]);

  return throttledValue;
}

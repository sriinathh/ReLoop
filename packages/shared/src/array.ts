// @reloop/shared — Pure array manipulation helpers

import type { SortDirection } from '@reloop/types';

/**
 * Splits an array into chunks of the given size.
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  if (size <= 0) {
    return [];
  }
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * Returns a new array with duplicate primitives removed, preserving order.
 */
export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

/**
 * Groups array items into buckets keyed by the stringified value at `key`.
 */
export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  const result: Record<string, T[]> = {};
  for (const item of arr) {
    const groupKey = String(item[key]);
    const bucket = result[groupKey];
    if (bucket) {
      bucket.push(item);
    } else {
      result[groupKey] = [item];
    }
  }
  return result;
}

function compareValues(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  return String(a).localeCompare(String(b));
}

/**
 * Returns a new array sorted by the given key and direction (default 'asc').
 */
export function sortBy<T>(
  arr: T[],
  key: keyof T,
  direction: SortDirection = 'asc',
): T[] {
  const sorted = [...arr].sort((a, b) => compareValues(a[key], b[key]));
  return direction === 'desc' ? sorted.reverse() : sorted;
}

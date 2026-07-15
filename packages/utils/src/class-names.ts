// @reloop/utils — Conditional className joiner (clsx-lite)

export type ClassValue = string | undefined | null | false;

/**
 * Joins truthy class name values into a single space-separated string.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}

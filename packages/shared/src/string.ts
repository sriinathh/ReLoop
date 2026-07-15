// @reloop/shared — Pure string manipulation helpers

/**
 * Uppercases the first character of a string.
 */
export function capitalize(str: string): string {
  if (str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncates a string to maxLen characters, appending an ellipsis when trimmed.
 */
export function truncate(str: string, maxLen: number): string {
  if (maxLen <= 0 || str.length <= maxLen) {
    return str;
  }
  return `${str.slice(0, maxLen).trimEnd()}…`;
}

/**
 * Converts a string into a URL-friendly slug.
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Masks all but the last `visibleChars` characters of a string.
 */
export function maskString(str: string, visibleChars: number): string {
  if (visibleChars <= 0) {
    return '*'.repeat(str.length);
  }
  if (str.length <= visibleChars) {
    return str;
  }
  const masked = '*'.repeat(str.length - visibleChars);
  return `${masked}${str.slice(-visibleChars)}`;
}

/**
 * Generates a numeric OTP string of the given length (default 6).
 */
export function generateOTP(length = 6): string {
  let otp = '';
  for (let i = 0; i < length; i += 1) {
    otp += Math.floor(Math.random() * 10).toString();
  }
  return otp;
}

/**
 * Generates a reasonably unique, non-cryptographic id.
 */
export function generateId(): string {
  const random = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `${time}${random}`;
}

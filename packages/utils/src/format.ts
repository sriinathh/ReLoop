// @reloop/utils — Human-readable formatting helpers

import { format, formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Formats an amount in paise into an INR currency string, e.g. 1050 -> '₹10.50'.
 */
export function formatCurrency(paise: number): string {
  const rupees = paise / 100;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Formats a weight in grams into a readable string, e.g. 1500 -> '1.5 kg'.
 */
export function formatWeight(grams: number): string {
  if (grams < 1000) {
    return `${grams} g`;
  }
  const kg = grams / 1000;
  return `${kg.toLocaleString('en-IN', { maximumFractionDigits: 2 })} kg`;
}

/**
 * Formats an ISO 8601 date string into a readable date, e.g. '15 Jul 2026'.
 */
export function formatDate(iso: string): string {
  return format(parseISO(iso), 'dd MMM yyyy');
}

/**
 * Formats an ISO 8601 date string into a relative time, e.g. '3 hours ago'.
 */
export function formatRelativeTime(iso: string): string {
  return formatDistanceToNow(parseISO(iso), { addSuffix: true });
}

/**
 * Formats a 10-digit Indian phone number, e.g. '9876543210' -> '+91 98765 43210'.
 */
export function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  if (local.length !== 10) {
    return phone;
  }
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
}

/**
 * Formats a byte count into a human-readable file size, e.g. 1536 -> '1.5 KB'.
 */
export function formatFileSize(bytes: number): string {
  if (bytes <= 0) {
    return '0 B';
  }
  const units = ['B', 'KB', 'MB', 'GB', 'TB'] as const;
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / Math.pow(1024, exponent);
  const unit = units[exponent] ?? 'B';
  return `${value.toFixed(exponent === 0 ? 0 : 1)} ${unit}`;
}

// @reloop/utils — Boolean input validators for Indian-context fields

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/; // 10-digit Indian mobile number
const PINCODE_REGEX = /^[1-9]\d{5}$/; // 6-digit Indian PIN code
const AADHAAR_REGEX = /^\d{12}$/; // 12-digit Aadhaar
const GST_REGEX =
  /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/; // 15-char GSTIN

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_REGEX.test(value.trim());
}

export function isValidPincode(value: string): boolean {
  return PINCODE_REGEX.test(value.trim());
}

export function isValidAadhaar(value: string): boolean {
  return AADHAAR_REGEX.test(value.replace(/\s/g, ''));
}

export function isValidGST(value: string): boolean {
  return GST_REGEX.test(value.trim().toUpperCase());
}

/**
 * Strong password: min 8 chars, at least one lowercase, uppercase, digit, and symbol.
 */
export function isStrongPassword(value: string): boolean {
  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  return strongRegex.test(value);
}

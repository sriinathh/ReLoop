// @reloop/shared — Pure numeric helpers

/**
 * Clamps a value between an inclusive min and max.
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

/**
 * Rounds a value to the given number of decimal places.
 */
export function roundTo(val: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(val * factor) / factor;
}

/**
 * Formats an amount in paise as a plain rupee string, e.g. 1050 -> '10.50'.
 */
export function formatPaise(paise: number): string {
  return (paise / 100).toFixed(2);
}

/**
 * Converts paise to rupees as a number, e.g. 1050 -> 10.5.
 */
export function paiseToRupees(paise: number): number {
  return roundTo(paise / 100, 2);
}

/**
 * Converts rupees to whole paise, e.g. 10.5 -> 1050.
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

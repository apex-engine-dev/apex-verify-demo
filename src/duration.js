const UNITS = { h: 3_600_000, m: 60_000, s: 1_000 };

/**
 * Parse a duration such as "1h30m" or "45m" into milliseconds.
 * Supported units: h (hours), m (minutes) and s (seconds).
 */
export function parseDuration(text) {
  if (typeof text !== "string" || text.trim() === "") throw new Error("duration must be a non-empty string");
  let total = 0;
  for (const [, num, unit] of text.trim().matchAll(/(\d+)([a-z])/g)) {
    total += Number(num) * (UNITS[unit] ?? 0);
  }
  return total;
}

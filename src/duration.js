const UNITS = { h: 3_600_000, m: 60_000, s: 1_000 };

/**
 * Parse a duration such as "1h30m15s" or "45m" into milliseconds.
 * Supported units: h (hours), m (minutes) and s (seconds). Anything else throws.
 */
export function parseDuration(text) {
  if (typeof text !== "string" || text.trim() === "") throw new Error("duration must be a non-empty string");
  const s = text.trim();
  if (!/^(\d+[a-z])+$/.test(s)) throw new Error(`invalid duration: ${text}`);
  let total = 0;
  for (const [, num, unit] of s.matchAll(/(\d+)([a-z])/g)) {
    if (!(unit in UNITS)) throw new Error(`unknown unit "${unit}" in ${text}`);
    total += Number(num) * UNITS[unit];
  }
  return total;
}

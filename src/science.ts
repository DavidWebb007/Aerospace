export function lift(alpha: number, zero = 0) {
  if (!Number.isFinite(alpha) || !Number.isFinite(zero))
    throw RangeError("Use finite angles in radians");
  return 2 * Math.PI * (alpha - zero);
}
export const radians = (degrees: number) => (degrees * Math.PI) / 180;

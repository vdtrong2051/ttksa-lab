function positive(value: number): number {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError("Positive finite value required");
  return value;
}
export function periodSeconds(frequencyHz: number): number { return 1 / positive(frequencyHz); }
export function wavelengthMeters(speedMs: number, frequencyHz: number): number { return positive(speedMs) / positive(frequencyHz); }
export function speedFromResonance(frequencyHz: number, firstM: number, secondM: number): number {
  if (!Number.isFinite(firstM) || !Number.isFinite(secondM) || firstM < 0 || secondM <= firstM) throw new RangeError("Ordered resonance lengths in meters required");
  return 2 * positive(frequencyHz) * (secondM - firstM);
}

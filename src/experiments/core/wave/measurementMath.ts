export function mean(values: readonly number[]): number {
  if (!values.length || values.some((value) => !Number.isFinite(value))) throw new RangeError("Finite nonempty measurements required");
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
export function meanAbsoluteDeviation(values: readonly number[]): number {
  const average = mean(values);
  return mean(values.map((value) => Math.abs(value - average)));
}
export function relativeErrorPercent(measured: number, reference: number): number {
  if (!Number.isFinite(measured) || !Number.isFinite(reference) || reference === 0) throw new RangeError("Finite nonzero reference required");
  return Math.abs((measured - reference) / reference) * 100;
}

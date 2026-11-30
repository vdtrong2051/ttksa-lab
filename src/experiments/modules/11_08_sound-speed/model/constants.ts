export const FREQ_PRESETS = [440, 500, 600, 700] as const
export type Frequency = (typeof FREQ_PRESETS)[number]
export const TRUE_SPEED_MS = 340
export const END_CORRECTION_CM = 1.2
export const TUBE_MAX_CM = 66
export const TUBE_MIN_CM = 2
export const RECORD_TOLERANCE_CM = 0.2
export const REARM_DISTANCE_CM = 1.2

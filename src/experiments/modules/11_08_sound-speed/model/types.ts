import type { Frequency } from './constants'
export interface ResonanceCalc { lambdaCm:number; loudness:number; dbLevel:number; order:number; offsetCm:number; isResonant:boolean; nearPeak:boolean }
export interface MeasurementSeries { l1: number[]; l2: number[]; armed: boolean; lastPosition: number|null }
export type MeasurementBook = Record<Frequency, MeasurementSeries>

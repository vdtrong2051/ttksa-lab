export type LightMode = 'single' | 'double' | 'triple' | 'white'
export interface YoungConfig {
  isPowerOn: boolean
  mode: LightMode
  a: number
  D: number
  lambda1: number
  lambda2: number
  lambda3: number
  viewWidthMm: number
  showMarkers: boolean
  showDiffraction: boolean
}
export interface Observation {
  mode: LightMode
  a: number
  D: number
  wavelengths: number[]
  width: number
  channel: number
  first: number
  second: number
  intervals: number
  measured: number
  predicted: number
  errorPercent: number
}

import type { YoungConfig } from './types'
export const initialConfig: YoungConfig = {
  isPowerOn: false,
  mode: 'single',
  a: 0.5,
  D: 1.5,
  lambda1: 600,
  lambda2: 450,
  lambda3: 400,
  viewWidthMm: 24,
  showMarkers: true,
  showDiffraction: false,
}
export const modeLabels = {
  single: 'Một màu', double: 'Hai màu', triple: 'Ba màu', white: 'Ánh sáng trắng',
} as const

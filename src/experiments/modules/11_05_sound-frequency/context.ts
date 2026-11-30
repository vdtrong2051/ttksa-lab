import { createExperimentSessionContext, useExperimentSession } from '../../core/session'
import type { ExperimentNavigation } from '../../core/types'
import type { SoundFrequencyController } from './controller/useSoundFrequencyController'

export const SoundFrequencySessionContext = createExperimentSessionContext<{
  controller: SoundFrequencyController
  navigation: ExperimentNavigation
  setScopeCanvas: (canvas: HTMLCanvasElement | null) => void
}>()
export function useSoundFrequencySession() {
  return useExperimentSession(SoundFrequencySessionContext, 'sound-frequency')
}

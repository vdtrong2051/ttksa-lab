import { createExperimentSessionContext, useExperimentSession } from '../../core/session'
import type { ExperimentNavigation } from '../../core/types'
import type { SoundSpeedController } from './controller/useSoundSpeedController'

export const SoundSpeedSessionContext = createExperimentSessionContext<{
  controller: SoundSpeedController
  attachPractice: (el: HTMLDivElement | null) => void
  navigation: ExperimentNavigation
}>()
export function useSoundSpeedSession() {
  return useExperimentSession(SoundSpeedSessionContext, 'sound-speed')
}

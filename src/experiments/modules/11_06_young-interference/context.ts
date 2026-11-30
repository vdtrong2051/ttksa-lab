import { createExperimentSessionContext, useExperimentSession } from '../../core/session'
import type { ExperimentNavigation } from '../../core/types'
import type { YoungInterferenceController } from './controller/useYoungInterferenceController'

export const YoungInterferenceSessionContext = createExperimentSessionContext<{
  controller: YoungInterferenceController
  attachPractice: (el: HTMLDivElement | null) => void
  navigation: ExperimentNavigation
}>()
export function useYoungInterferenceSession() {
  return useExperimentSession(YoungInterferenceSessionContext, 'young-interference')
}

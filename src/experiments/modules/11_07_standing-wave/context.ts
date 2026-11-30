import { createExperimentSessionContext, useExperimentSession } from '../../core/session'
import type { ExperimentNavigation } from '../../core/types'
import type { StandingWaveController } from './controller/useStandingWaveController'

export const StandingWaveSessionContext = createExperimentSessionContext<{
  controller: StandingWaveController
  navigation: ExperimentNavigation
}>()
export function useStandingWaveSession() {
  return useExperimentSession(StandingWaveSessionContext, 'standing-wave')
}

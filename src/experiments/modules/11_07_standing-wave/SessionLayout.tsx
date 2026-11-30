import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import { useExperimentSessionRoute } from '../../core/navigation'
import { StandingWaveSessionContext } from './context'
import { useStandingWaveController } from './controller/useStandingWaveController'
import { moduleMeta, modulePhases } from './model/data'
import StandingWaveRuntime from './simulation/StandingWaveRuntime'
import './styles.css'

export default function StandingWaveSessionLayout() {
  const { activePhase, isPractice, navigation } = useExperimentSessionRoute(moduleMeta.slug)
  const controller = useStandingWaveController()
  return (
    <StandingWaveSessionContext.Provider value={{ controller, navigation }}>
      <ExperimentShell meta={moduleMeta} backTo="/experiments/11/song">
        <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
          activePhase={activePhase} isPractice={isPractice}
          utilityActions={<button type="button" className="experiment-lab-button" onClick={controller.resetSession}>Đặt lại phiên kiểm thử</button>}
          persistentRuntime={<ExperimentRuntimeHost active={isPractice}>
            <StandingWaveRuntime count={controller.state.diagnosticCount} />
          </ExperimentRuntimeHost>}>
          <Outlet />
        </ExperimentViewShell>
      </ExperimentShell>
    </StandingWaveSessionContext.Provider>
  )
}

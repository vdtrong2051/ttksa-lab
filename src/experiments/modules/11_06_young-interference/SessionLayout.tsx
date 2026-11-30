import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import { useExperimentSessionRoute } from '../../core/navigation'
import { YoungInterferenceSessionContext } from './context'
import { useYoungInterferenceController } from './controller/useYoungInterferenceController'
import { moduleMeta, modulePhases } from './model/data'
import YoungInterferenceRuntime from './simulation/YoungInterferenceRuntime'
import './styles.css'

export default function YoungInterferenceSessionLayout() {
  const { activePhase, isPractice, navigation } = useExperimentSessionRoute(moduleMeta.slug)
  const controller = useYoungInterferenceController()
  return (
    <YoungInterferenceSessionContext.Provider value={{ controller, navigation }}>
      <ExperimentShell meta={moduleMeta} backTo="/experiments/11/song">
        <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
          activePhase={activePhase} isPractice={isPractice}
          utilityActions={<button type="button" className="experiment-lab-button" onClick={controller.resetSession}>Đặt lại phiên kiểm thử</button>}
          persistentRuntime={<ExperimentRuntimeHost active={isPractice}>
            <YoungInterferenceRuntime count={controller.state.diagnosticCount} />
          </ExperimentRuntimeHost>}>
          <Outlet />
        </ExperimentViewShell>
      </ExperimentShell>
    </YoungInterferenceSessionContext.Provider>
  )
}

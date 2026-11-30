import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import { useExperimentSessionRoute } from '../../core/navigation'
import { SoundSpeedSessionContext } from './context'
import { useSoundSpeedController } from './controller/useSoundSpeedController'
import { moduleMeta, modulePhases } from './model/data'
import SoundSpeedRuntime from './simulation/SoundSpeedRuntime'
import './styles.css'

export default function SoundSpeedSessionLayout() {
  const { activePhase, isPractice, navigation } = useExperimentSessionRoute(moduleMeta.slug)
  const controller = useSoundSpeedController()
  return (
    <SoundSpeedSessionContext.Provider value={{ controller, navigation }}>
      <ExperimentShell meta={moduleMeta} backTo="/experiments/11/song">
        <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
          activePhase={activePhase} isPractice={isPractice}
          utilityActions={<button type="button" className="experiment-lab-button" onClick={controller.resetSession}>Đặt lại phiên kiểm thử</button>}
          persistentRuntime={<ExperimentRuntimeHost active={isPractice}>
            <SoundSpeedRuntime count={controller.state.diagnosticCount} />
          </ExperimentRuntimeHost>}>
          <Outlet />
        </ExperimentViewShell>
      </ExperimentShell>
    </SoundSpeedSessionContext.Provider>
  )
}

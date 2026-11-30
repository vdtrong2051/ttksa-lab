import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import { useExperimentSessionRoute } from '../../core/navigation'
import { SoundFrequencySessionContext } from './context'
import { useSoundFrequencyController } from './controller/useSoundFrequencyController'
import { moduleMeta, modulePhases } from './model/data'
import SoundFrequencyRuntime from './simulation/SoundFrequencyRuntime'
import './styles.css'

export default function SoundFrequencySessionLayout() {
  const { activePhase, isPractice, navigation } = useExperimentSessionRoute(moduleMeta.slug)
  const controller = useSoundFrequencyController()
  return (
    <SoundFrequencySessionContext.Provider value={{ controller, navigation }}>
      <ExperimentShell meta={moduleMeta} backTo="/experiments/11/song">
        <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
          activePhase={activePhase} isPractice={isPractice}
          utilityActions={<button type="button" className="experiment-lab-button" onClick={controller.resetSession}>Đặt lại phiên kiểm thử</button>}
          persistentRuntime={<ExperimentRuntimeHost active={isPractice}>
            <SoundFrequencyRuntime count={controller.state.diagnosticCount} />
          </ExperimentRuntimeHost>}>
          <Outlet />
        </ExperimentViewShell>
      </ExperimentShell>
    </SoundFrequencySessionContext.Provider>
  )
}

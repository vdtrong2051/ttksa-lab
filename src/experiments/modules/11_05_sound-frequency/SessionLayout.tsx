import { useCallback, useEffect, useState } from 'react'
import SimulationErrorBoundary from '../../core/SimulationErrorBoundary'
import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import { useExperimentSessionRoute } from '../../core/navigation'
import { SoundFrequencySessionContext } from './context'
import { useSoundFrequencyController } from './controller/useSoundFrequencyController'
import { moduleMeta, modulePhases } from './model/data'
import SoundFrequencyRuntime from './simulation/SoundFrequencyRuntime'
import { drawOscilloscopeScreen } from './simulation/OscilloscopeRenderer'
import './styles.css'

export default function SoundFrequencySessionLayout() {
  const { activePhase, isPractice, navigation } = useExperimentSessionRoute(moduleMeta.slug)
  const controller = useSoundFrequencyController(isPractice)
  const [scopeCanvas,setScopeCanvas]=useState<HTMLCanvasElement|null>(null)
  const [runtimeVisited,setRuntimeVisited]=useState(isPractice)
  const attachScopeCanvas = useCallback((canvas:HTMLCanvasElement|null)=>{
    setScopeCanvas(canvas)
    if(canvas)setRuntimeVisited(true)
  },[])
  const signal=controller.signal
  useEffect(()=>{
    if(!scopeCanvas || !isPractice)return
    const ctx=scopeCanvas.getContext('2d')
    if(!ctx)return
    const canvas=scopeCanvas
    const paint=()=>drawOscilloscopeScreen(ctx,canvas.width,canvas.height,signal)
    paint()
    return signal.subscribe(paint)
  },[scopeCanvas,isPractice,signal])
  return (
    <SoundFrequencySessionContext.Provider value={{ controller, navigation, setScopeCanvas: attachScopeCanvas }}>
      <ExperimentShell meta={moduleMeta} backTo="/experiments/11/song">
        <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
          activePhase={activePhase} isPractice={isPractice}
          utilityActions={<button type="button" className="experiment-lab-button" onClick={controller.resetSession}>Đặt lại thí nghiệm</button>}
          persistentRuntime={<ExperimentRuntimeHost active={isPractice} mounted={runtimeVisited}>
            <SimulationErrorBoundary><SoundFrequencyRuntime controller={controller} active={isPractice} /></SimulationErrorBoundary>
          </ExperimentRuntimeHost>}>
          <Outlet />
        </ExperimentViewShell>
      </ExperimentShell>
    </SoundFrequencySessionContext.Provider>
  )
}

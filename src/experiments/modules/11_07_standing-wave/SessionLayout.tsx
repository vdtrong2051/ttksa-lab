import {useState,useCallback,useRef} from 'react'
import {Outlet} from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import SimulationErrorBoundary from '../../core/SimulationErrorBoundary'
import {useExperimentSessionRoute} from '../../core/navigation'
import {StandingWaveSessionContext} from './context'
import {useStandingWaveController} from './controller/useStandingWaveController'
import {moduleMeta,modulePhases} from './model/data'
import StandingWaveRuntime from './simulation/StandingWaveRuntime'
import './styles.css'
export default function StandingWaveSessionLayout(){
 const {activePhase,isPractice,navigation}=useExperimentSessionRoute(moduleMeta.slug)
 const phaseRef=useRef(0)
 const canvas2DRef=useRef<HTMLCanvasElement|null>(null)
 const resetVisualPhase=useCallback(()=>{phaseRef.current=0},[])
 const attachDiagram=useCallback((el:HTMLCanvasElement|null)=>{canvas2DRef.current=el},[])
 const controller=useStandingWaveController(isPractice,resetVisualPhase)
 const [visited,setVisited]=useState(isPractice)
 const attach=useCallback((el:HTMLDivElement|null)=>{if(el)setVisited(true)},[])
 return <StandingWaveSessionContext.Provider value={{controller,navigation,attachPractice:attach,attachDiagram}}><ExperimentShell meta={moduleMeta}><ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases} activePhase={activePhase} isPractice={isPractice} utilityActions={<button type="button" className="experiment-lab-button" onClick={()=>{if(window.confirm('Đặt lại toàn bộ phiên thí nghiệm?'))controller.resetSession()}}>Đặt lại phiên</button>} persistentRuntime={<ExperimentRuntimeHost active={isPractice} mounted={visited}><SimulationErrorBoundary><StandingWaveRuntime controller={controller} active={isPractice} phaseRef={phaseRef} canvas2DRef={canvas2DRef}/></SimulationErrorBoundary></ExperimentRuntimeHost>}><Outlet/></ExperimentViewShell></ExperimentShell></StandingWaveSessionContext.Provider>
}

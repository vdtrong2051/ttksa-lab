import {useState,useCallback} from 'react'
import {Outlet} from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import SimulationErrorBoundary from '../../core/SimulationErrorBoundary'
import {useExperimentSessionRoute} from '../../core/navigation'
import {SoundSpeedSessionContext} from './context'
import {useSoundSpeedController} from './controller/useSoundSpeedController'
import {moduleMeta,modulePhases} from './model/data'
import SoundSpeedRuntime from './simulation/SoundSpeedRuntime'
import './styles.css'
export default function SoundSpeedSessionLayout(){
 const {activePhase,isPractice,navigation}=useExperimentSessionRoute(moduleMeta.slug)
 const controller=useSoundSpeedController(isPractice)
 const [visited,setVisited]=useState(isPractice)
 const attach=useCallback((el:HTMLDivElement|null)=>{if(el)setVisited(true)},[])
 return <SoundSpeedSessionContext.Provider value={{controller,navigation,attachPractice:attach}}><ExperimentShell meta={moduleMeta}><ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases} activePhase={activePhase} isPractice={isPractice} utilityActions={<button type="button" className="experiment-lab-button" onClick={()=>{if(window.confirm('Đặt lại toàn bộ phiên thí nghiệm?'))controller.resetSession()}}>Đặt lại phiên</button>} persistentRuntime={<ExperimentRuntimeHost active={isPractice} mounted={visited}><SimulationErrorBoundary><SoundSpeedRuntime controller={controller} active={isPractice}/></SimulationErrorBoundary></ExperimentRuntimeHost>}><Outlet/></ExperimentViewShell></ExperimentShell></SoundSpeedSessionContext.Provider>
}

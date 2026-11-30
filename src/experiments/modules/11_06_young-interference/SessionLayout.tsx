import { useState, useCallback } from 'react'
import { Outlet } from 'react-router'
import ExperimentRuntimeHost from '../../core/ExperimentRuntimeHost'
import ExperimentShell from '../../core/ExperimentShell'
import ExperimentViewShell from '../../core/ExperimentViewShell'
import SimulationErrorBoundary from '../../core/SimulationErrorBoundary'
import { useExperimentSessionRoute } from '../../core/navigation'
import { YoungInterferenceSessionContext } from './context'
import { useYoungInterferenceController } from './controller/useYoungInterferenceController'
import { moduleMeta,modulePhases } from './model/data'
import YoungInterferenceRuntime from './simulation/YoungInterferenceRuntime'
import './styles.css'
export default function YoungInterferenceSessionLayout(){
  const {activePhase,isPractice,navigation}=useExperimentSessionRoute(moduleMeta.slug)
  const controller=useYoungInterferenceController()
  const [visited,setVisited]=useState(isPractice)
  const attachPractice=useCallback((el:HTMLDivElement|null)=>{if(el)setVisited(true)},[])
  return <YoungInterferenceSessionContext.Provider value={{controller,navigation,attachPractice}}>
    <ExperimentShell meta={moduleMeta}>
      <ExperimentViewShell experimentSlug={moduleMeta.slug} phases={modulePhases}
        activePhase={activePhase} isPractice={isPractice}
        utilityActions={<button type="button" className="experiment-lab-button" onClick={()=>{
          if(window.confirm('Đặt lại toàn bộ phiên thí nghiệm?'))controller.resetSession()
        }}>Đặt lại phiên</button>}
        persistentRuntime={<ExperimentRuntimeHost active={isPractice} mounted={visited}>
          <SimulationErrorBoundary>
            <YoungInterferenceRuntime cfg={controller.cfg} profile={controller.profile} active={isPractice}
              togglePower={controller.togglePower} viewResetCount={controller.viewResetCount}/>
          </SimulationErrorBoundary>
        </ExperimentRuntimeHost>}>
        <Outlet/>
      </ExperimentViewShell>
    </ExperimentShell>
  </YoungInterferenceSessionContext.Provider>
}

import {useEffect,useRef} from 'react'
import type {ComponentRef} from 'react'
import {Canvas,useThree} from '@react-three/fiber'
import {OrbitControls,PerspectiveCamera} from '@react-three/drei'
import type { YoungConfig } from '../model/types'
import type { OpticalProfile } from '../model/physics'
import YoungInterferenceScene from './YoungInterferenceScene'
interface Props {
  cfg: YoungConfig; profile: OpticalProfile; active: boolean
  togglePower:()=>void; viewResetCount:number
}
function Scene({cfg,profile,active,togglePower,viewResetCount}:Props){
  const {width,height}=useThree(s=>s.size)
  const invalidate=useThree(s=>s.invalidate)
  const orbit=useRef<ComponentRef<typeof OrbitControls>>(null)
  useEffect(()=>{
    const control=orbit.current
    if(control){control.object.position.set(-1.2,4.0,12.8);control.target.set(0.2,0.1,0);control.update()}
  },[viewResetCount])
  useEffect(()=>{if(active)invalidate()},[active,cfg,profile,invalidate])
  return <>
    <PerspectiveCamera makeDefault position={[-1.2,4,12.8]} fov={42} zoom={Math.min(1.05,Math.max(.48,width/Math.max(1,height)/1.5))}/>
    <YoungInterferenceScene cfg={cfg} profile={profile} onTogglePower={togglePower}/>
    <OrbitControls ref={orbit} makeDefault enabled={active} target={[.2,.1,0]} minDistance={7} maxDistance={24} maxPolarAngle={Math.PI/2-.03}/>
  </>
}
export default function YoungInterferenceRuntime(props:Props){
  return <Canvas shadows gl={{antialias:true}} dpr={[1,1.5]} frameloop={props.active?'demand':'never'}>
    <color attach="background" args={['#080e19']}/>
    <Scene {...props}/>
  </Canvas>
}

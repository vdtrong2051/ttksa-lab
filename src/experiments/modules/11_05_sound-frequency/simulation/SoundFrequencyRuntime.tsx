import { Suspense, useEffect, useRef } from 'react'
import type { ComponentRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import SoundFrequencyScene from './SoundFrequencyScene'
import type { SoundFrequencyController } from '../controller/useSoundFrequencyController'
function LabCamera() {
  const size=useThree(state=>state.size)
  const zoom=Math.min(1,Math.max(0.42,size.width/Math.max(1,size.height)/1.65))
  return <PerspectiveCamera makeDefault position={[0.3,2.3,8.2]} fov={40} zoom={zoom}/>
}
function LabOrbitControls({active,resetCount}:{active:boolean;resetCount:number}) {
  const controls=useRef<ComponentRef<typeof OrbitControls>>(null)
  useEffect(()=>{
    const orbit=controls.current
    if(!orbit)return
    orbit.object.position.set(0.3,2.3,8.2)
    orbit.target.set(0,-0.25,0)
    orbit.update()
  },[resetCount])
  return <OrbitControls ref={controls} makeDefault enabled={active} target={[0,-0.25,0]} minDistance={6} maxDistance={16} maxPolarAngle={Math.PI/2-0.05}/>
}
export default function SoundFrequencyRuntime({controller,active}:{controller:SoundFrequencyController;active:boolean}) {
  return <Canvas shadows gl={{antialias:true}} dpr={[1,1.5]} frameloop={active?'always':'never'}>
    <LabCamera />
    <color attach="background" args={['#dbeafe']} />
    <Suspense fallback={null}><SoundFrequencyScene signal={controller.signal} fork={controller.fork} distanceCm={controller.distanceCm} onStrike={controller.handleStrike}/></Suspense>
    <LabOrbitControls active={active} resetCount={controller.viewResetCount}/>
  </Canvas>
}

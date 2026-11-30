import {useEffect,useRef} from 'react'
import type {ComponentRef,RefObject} from 'react'
import {Canvas,useThree} from '@react-three/fiber'
import {OrbitControls,PerspectiveCamera} from '@react-three/drei'
import StandingWaveScene from './StandingWaveScene'
import type {StandingWaveController} from '../controller/useStandingWaveController'
interface RuntimeProps {
 controller: StandingWaveController
 active: boolean
 phaseRef: RefObject<number>
 canvas2DRef: RefObject<HTMLCanvasElement|null>
}
function Scene({controller:c,active,phaseRef,canvas2DRef}:RuntimeProps){
 const {width,height}=useThree(s=>s.size)
 const invalidate=useThree(s=>s.invalidate)
 const orbit=useRef<ComponentRef<typeof OrbitControls>>(null)
 useEffect(()=>{const control=orbit.current;if(control){control.object.position.set(0,1.4,10.5);control.target.set(0,-0.1,0);control.update()}},[c.viewResetCount])
 useEffect(()=>{if(active)invalidate()},[active,c.cfg,c.profile,invalidate])
 return <><PerspectiveCamera makeDefault position={[0,1.4,10.5]} fov={38} zoom={Math.min(1.25,Math.max(0.55,width/Math.max(1,height)/1.4))}/><StandingWaveScene cfg={c.cfg} metrics={c.metrics} profile={c.profile} phaseRef={phaseRef} canvas2DRef={canvas2DRef} active={active}/><OrbitControls ref={orbit} makeDefault enabled={active} target={[0,-0.1,0]} minDistance={6} maxDistance={18} maxPolarAngle={Math.PI/2}/></>
}
export default function StandingWaveRuntime({controller,active,phaseRef,canvas2DRef}:RuntimeProps){return <Canvas shadows gl={{antialias:true}} dpr={[1,1.5]} frameloop={!active?'never':controller.cfg.isPlaying?'always':'demand'}><color attach="background" args={['#020617']}/><Scene controller={controller} active={active} phaseRef={phaseRef} canvas2DRef={canvas2DRef}/></Canvas>}

import { Suspense, useEffect, useRef } from 'react'
import type { ComponentRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import SoundSpeedScene from './SoundSpeedScene'
import type { SoundSpeedController } from '../controller/useSoundSpeedController'
import { dragPosition } from '../model/physics'
function Camera(){const {width,height}=useThree(s=>s.size);return <PerspectiveCamera makeDefault position={[1.6,1.7,12.2]} fov={40} zoom={Math.min(1.15,Math.max(0.55,width/Math.max(1,height)/1.05))}/>}
function Scene({controller:c,active}:{controller:SoundSpeedController;active:boolean}){
 const orbit=useRef<ComponentRef<typeof OrbitControls>>(null)
 const drag=useRef<{y:number;cm:number;direction:1|-1;scale:number;id:number}|null>(null)
 const {gl}=useThree()
 useEffect(()=>{const control=orbit.current;if(!control)return;control.object.position.set(1.6,1.7,12.2);control.target.set(-0.5,0.3,0);control.update()},[c.viewResetCount])
 const move=c.setPistonCm
 useEffect(()=>{
  if(!active)return
  const onMove=(e:PointerEvent)=>{const d=drag.current;if(d&&e.pointerId===d.id){e.preventDefault();move(dragPosition(d.cm,d.y,e.clientY,d.scale,d.direction))}}
  const end=(e?:PointerEvent)=>{if(e&&e.pointerId!==drag.current?.id)return;drag.current=null;if(orbit.current)orbit.current.enabled=active}
  const blur=()=>end()
  window.addEventListener('pointermove',onMove,{passive:false});window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);window.addEventListener('blur',blur);gl.domElement.addEventListener('lostpointercapture',end)
  return ()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end);window.removeEventListener('blur',blur);gl.domElement.removeEventListener('lostpointercapture',end)}
 },[active,move,gl])
 // Cleanup when leaving practice: the runtime stays mounted, but an active pointer must be released.
 useEffect(()=>{if(active)return;const d=drag.current;drag.current=null;if(d&&gl.domElement.hasPointerCapture(d.id))gl.domElement.releasePointerCapture(d.id);if(orbit.current)orbit.current.enabled=false},[active,gl])
 function start(y:number,direction:1|-1,scale:number,id:number){if(!active)return;drag.current={y,cm:c.pistonCm,direction,scale,id};if(orbit.current)orbit.current.enabled=false;try{gl.domElement.setPointerCapture(id)}catch{/* pointer capture unavailable */}}
 return <><Camera/><SoundSpeedScene pistonCm={c.pistonCm} freq={c.freq} isPowerOn={c.powered&&active} res={c.res} onStartDrag={start} onTogglePower={c.togglePower} onCycleFreq={c.cycleFreq}/><OrbitControls ref={orbit} makeDefault enabled={active} target={[-0.5,0.3,0]} minDistance={8} maxDistance={18} maxPolarAngle={Math.PI/2}/></>
}
export default function SoundSpeedRuntime({controller,active}:{controller:SoundSpeedController;active:boolean}){return <Canvas shadows gl={{antialias:true}} dpr={[1,1.5]} frameloop={!active?'never':controller.powered?'always':'demand'}><color attach="background" args={['#e0f2fe']}/><Suspense fallback={null}><Scene controller={controller} active={active}/></Suspense></Canvas>}

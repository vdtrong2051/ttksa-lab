import {useEffect,useRef} from 'react'
import type {PointerEvent} from 'react'
import type {OpticalProfile} from '../model/physics'
import {drawScreen} from '../simulation/OpticalScreen'
interface Props {
  profile: OpticalProfile
  width: number
  probe: number
  onProbe:(x:number)=>void
  markers:boolean
  coincidence:number|null
  first:number|null
  second:number|null
  power:boolean
}
export default function Analyzer({profile,width,probe,onProbe,markers,coincidence,first,second,power}:Props){
  const canvas=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{if(canvas.current)drawScreen(canvas.current,profile,true)},[profile])
  function move(e:PointerEvent<HTMLDivElement>){
    const box=e.currentTarget.getBoundingClientRect()
    if(box.width<=0)return
    const ratio=Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))
    onProbe(Math.round((ratio-.5)*width*100)/100)
  }
  const percent=(x:number)=>`${(x/width+.5)*100}%`
  const n=coincidence?Math.min(20,Math.floor(width/2/coincidence)):0
  const ticks=Array.from({length:9},(_,i)=>-width/2+i*width/8)
  return <div className="yi-analyzer">
    <div className="yi-fringes" onPointerDown={move} onPointerMove={e=>{if(e.pointerType==='mouse'||e.buttons>0)move(e)}}>
      <canvas ref={canvas} aria-label="Hệ vân giao thoa trên màn"/>
      {markers&&power&&<span className="yi-center" style={{left:'50%'}}>O</span>}
      {markers&&power&&coincidence&&Array.from({length:2*n+1},(_,i)=>i-n).filter(k=>k!==0).map(k=>
        <span key={k} className="yi-coincidence" style={{left:percent(k*coincidence)}}/>
      )}
      {first!==null&&<span className="yi-mark" style={{left:percent(first)}}>1</span>}
      {second!==null&&<span className="yi-mark" style={{left:percent(second)}}>2</span>}
      <span className="yi-probe" style={{left:percent(probe)}}/>
      {!power&&<div className="yi-off">Nguồn sáng đang tắt</div>}
    </div>
    <div className="yi-ruler">{ticks.map((x,i)=><span key={i}>{Number(x.toFixed(2))}</span>)}</div>
    <div className="yi-probe-control">
      <label htmlFor="yi-probe">Đầu dò x (mm)</label>
      <input id="yi-probe" type="range" min={-width/2} max={width/2} step={.01} value={probe} onChange={e=>onProbe(Number(e.target.value))}/>
      <output>{probe.toFixed(2)} mm</output>
    </div>
  </div>
}

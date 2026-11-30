import {useEffect,useMemo,useRef,useState} from 'react'
import {createAudioEngine} from '../../../core/wave/audioEngine'
import {initialConfig,PRESETS,SYSTEM_DEFAULTS} from '../model/constants'
import {appendObservation,computePhysics,createProfile,observe,frequencyBounds} from '../model/physics'
import type {Observation,SimConfig,WaveSystem} from '../model/types'
export function useStandingWaveController(active:boolean, resetVisualPhase:()=>void){
 const [cfg,setCfg]=useState<SimConfig>(initialConfig)
 const [rows,setRows]=useState<Observation[]>([])
 const [selected,setSelected]=useState<Record<number,number>>({})
 const [submitted,setSubmitted]=useState(false)
 const [message,setMessage]=useState('Chọn một hệ, thay đổi tần số và quan sát nút, bụng.')
 const [viewResetCount,setViewResetCount]=useState(0)
 const [audioStatus,setAudioStatus]=useState('')
 const audioRef=useRef<ReturnType<typeof createAudioEngine>|null>(null)
 const {system,L,v,f}=cfg
 const metrics=useMemo(()=>computePhysics({system,L,v,f,isPlaying:false,slowMo:false,showEnvelope:true,showMarkers:true}),[system,L,v,f])
 const profile=useMemo(()=>createProfile({system,L,v,f,isPlaying:false,slowMo:false,showEnvelope:true,showMarkers:true},metrics,240),[system,L,v,f,metrics])
 useEffect(()=>{const engine=createAudioEngine();audioRef.current=engine;return()=>{audioRef.current=null;void engine.dispose().catch(()=>{})}},[])
 useEffect(()=>{if(!active)audioRef.current?.stop()},[active])
 function patch(p:Partial<SimConfig>){setCfg(c=>{const next={...c,...p};const {min,max}=frequencyBounds(next);return {...next,f:Math.max(min,Math.min(max,next.f))}})}
 function switchSystem(s:WaveSystem){patch(SYSTEM_DEFAULTS[s])}
 function applyPreset(p:keyof typeof PRESETS){patch(PRESETS[p])}
 function selectMode(n:number){patch({f:n*metrics.f1})}
 function record(){const row=observe(cfg,metrics);if(!row){setMessage('Chưa gần cộng hưởng. Hãy chỉnh tần số đến khi mô hình có nút và bụng rõ.');return}setRows(r=>appendObservation(r,row));setMessage(`Đã lưu họa âm ${row.mode}: ${row.nodes} nút, ${row.antinodes} bụng.`)}
 function listen(){const engine=audioRef.current;if(!active||!engine)return;const audible=Math.min(2600,cfg.f<75?cfg.f*4:cfg.f);setAudioStatus(cfg.f<75?'Âm minh họa cao hơn 4 lần để dễ nghe.':cfg.f>2600?'Âm minh họa giới hạn 2600 Hz.':'Nghe âm minh họa theo tần số kích thích.');void engine.play(audible,0.12*metrics.resAmplitude,1.5).catch(()=>setAudioStatus('Trình duyệt chưa phát được âm thanh.'))}
 function resetSession(){setCfg(initialConfig);setRows([]);setSelected({});setSubmitted(false);setMessage('Phiên mới. Chọn hệ và quan sát.');setAudioStatus('');resetVisualPhase();audioRef.current?.stop();setViewResetCount(v=>v+1)}
 return {cfg,metrics,profile,rows,selected,setSelected,submitted,setSubmitted,message,viewResetCount,audioStatus,patch,switchSystem,applyPreset,selectMode,record,listen,resetSession,clearRows:()=>setRows([]),resetView:()=>setViewResetCount(n=>n+1)}
}
export type StandingWaveController=ReturnType<typeof useStandingWaveController>

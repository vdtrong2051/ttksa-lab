import { useCallback, useEffect, useRef, useState } from 'react'
import { createAudioEngine } from '../../../core/wave/audioEngine'
import { FREQ_PRESETS } from '../model/constants'
import type { Frequency } from '../model/constants'
import { calcResonance, clampPosition, emptyBook, emptySeries, moveSeries, recordPosition, summarize } from '../model/physics'
export function useSoundSpeedController(active:boolean){
 const [freq,setFreq]=useState<Frequency>(500)
 const [pistonCm,setPiston]=useState(8)
 const [powered,setPowered]=useState(false)
 const [soundOn,setSoundOn]=useState(true)
 const [book,setBook]=useState(emptyBook)
 const [feedback,setFeedback]=useState('Bật máy phát để bắt đầu.')
 const [viewResetCount,setViewResetCount]=useState(0)
 const [selected,setSelected]=useState<Record<number,number>>({})
 const [submitted,setSubmitted]=useState(false)
 const [openIdx,setOpenIdx]=useState<number|null>(null)
 const [audioError,setAudioError]=useState(false)
 const audio=useRef<ReturnType<typeof createAudioEngine>|null>(null)
 const currentTone=useRef({freq:500,volume:0})
 const res=calcResonance(pistonCm,freq)
 const series=book[freq], summary=summarize(series,freq)
 const volume=0.015+0.12*res.loudness
 useEffect(()=>{currentTone.current={freq,volume};audio.current?.updateTone(freq,volume)},[freq,volume])
 useEffect(()=>{if(!active){audio.current?.stop()}},[active])
 useEffect(()=>()=>{const engine=audio.current;audio.current=null;if(engine)void engine.dispose().catch(()=>{})},[])
 function startAudio(){
  const engine=audio.current??(audio.current=createAudioEngine())
  setAudioError(false)
  void engine.play(freq,volume).then(()=>{const tone=currentTone.current;engine.updateTone(tone.freq,tone.volume)}).catch(()=>setAudioError(true))
 }
 function togglePower(){if(powered){audio.current?.stop();setPowered(false);setFeedback('Máy phát đã tắt.')}else{setPowered(true);if(soundOn&&active)startAudio();setFeedback('Dịch pít-tông chậm và quan sát độ to của âm.')}}
 function toggleSound(){if(soundOn){audio.current?.stop();setSoundOn(false)}else{setSoundOn(true);if(powered&&active)startAudio()}}
 function resumeAudio(){if(powered&&soundOn&&active)startAudio()}
 const setPistonCm=useCallback((value:number)=>{if(!Number.isFinite(value))return;const cm=clampPosition(value);setPiston(cm);setBook(b=>{const next=moveSeries(b[freq],cm);return next===b[freq]?b:{...b,[freq]:next}})},[freq])
 function changeFreq(value:Frequency){setFreq(value);setFeedback('Đã đổi tần số. Số liệu tần số trước vẫn được lưu.');if(powered&&soundOn&&active){audio.current?.updateTone(value,0.015+0.12*calcResonance(pistonCm,value).loudness)}}
 function cycleFreq(){changeFreq(FREQ_PRESETS[(FREQ_PRESETS.indexOf(freq)+1)%FREQ_PRESETS.length])}
 function record(){const outcome=recordPosition(series,pistonCm,freq,powered);setBook(b=>({...b,[freq]:outcome.series}));setFeedback(outcome.message)}
 function clearMeasurements(){setBook(b=>({...b,[freq]:emptySeries()}));setFeedback('Đã xóa số liệu của tần số đang chọn.')}
 function resetView(){setViewResetCount(n=>n+1)}
 function resetSession(){audio.current?.stop();setPowered(false);setSoundOn(true);setFreq(500);setPiston(8);setBook(emptyBook());setSelected({});setSubmitted(false);setOpenIdx(null);setAudioError(false);setFeedback('Bật máy phát để bắt đầu.');resetView()}
 return {freq,pistonCm,powered,soundOn,book,series,summary,res,feedback,viewResetCount,selected,setSelected,submitted,setSubmitted,openIdx,setOpenIdx,audioError,togglePower,toggleSound,resumeAudio,setPistonCm,changeFreq,cycleFreq,record,clearMeasurements,resetView,resetSession}
}
export type SoundSpeedController=ReturnType<typeof useSoundSpeedController>

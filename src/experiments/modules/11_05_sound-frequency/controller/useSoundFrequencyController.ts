import { useEffect, useRef, useState } from 'react'
import { createAudioEngine } from '../../../core/wave/audioEngine'
import { createSimulationClock } from '../../../core/wave/simulationClock'
import { mean, meanAbsoluteDeviation } from '../../../core/wave/measurementMath'
import { FORK_OPTIONS } from '../model/constants'
import type { MeasurementTrial } from '../model/types'
import { createSignalSession } from './signalSession'
export function useSoundFrequencyController(active:boolean) {
  const [signal] = useState(createSignalSession)
  const [clock] = useState(createSimulationClock)
  const audio = useRef<ReturnType<typeof createAudioEngine>|null>(null)
  const [selectedForkId,setSelectedForkId] = useState('A')
  const [distanceCm,setDistance] = useState(20)
  const [noiseLevel,setNoise] = useState(0.05)
  const [timeDivMs,setTime] = useState(1)
  const [voltsDiv,setVolts] = useState(1)
  const [isHeld,setHeld] = useState(false)
  const [isPowerOn,setPower] = useState(true)
  const [soundEnabled,setSound] = useState(true)
  const [trials,setTrials] = useState<MeasurementTrial[]>([])
  const [selected,setSelected] = useState<Record<number,number>>({})
  const [submitted,setSubmitted] = useState(false)
  const [feedback,setFeedback] = useState('')
  const [strikeCount,setStrikeCount] = useState(0)
  const [viewResetCount,setViewResetCount] = useState(0)
  const fork=FORK_OPTIONS.find(f=>f.id===selectedForkId)??FORK_OPTIONS[5]
  useEffect(()=>{const engine=createAudioEngine();audio.current=engine;return()=>{audio.current=null;void engine.dispose().catch(()=>{})}},[])
  // Acquisition is independent of WebGL; each capture notifies both displays.
  useEffect(()=>{
    if(!active){clock.pause();audio.current?.stop();return}
    const tick=()=>{const previous=clock.elapsedSeconds;const elapsed=clock.tick(performance.now());signal.advance(elapsed-previous)}
    const visibility=()=>{if(document.hidden){clock.pause();audio.current?.stop()}else{clock.play();tick()}}
    visibility()
    const timer=window.setInterval(()=>{if(!document.hidden)tick()},34)
    document.addEventListener('visibilitychange',visibility)
    return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',visibility);clock.pause();audio.current?.stop()}
  },[active,clock,signal])
  function setDistanceCm(v:number){setDistance(v);signal.configure({distanceCm:v})}
  function setNoiseLevel(v:number){setNoise(v);signal.configure({noiseLevel:v})}
  function setTimeDivMs(v:number){if(signal.isHeld)return;setTime(v);signal.configure({timeDivMs:v})}
  function setVoltsDiv(v:number){setVolts(v);signal.configure({voltsDiv:v})}
  function setIsPowerOn(v:boolean){setPower(v);signal.configure({isPowerOn:v});if(!v)setHeld(false)}
  function setSoundEnabled(v:boolean){setSound(v);if(!v)audio.current?.stop()}
  function handleSelectFork(id:string){setSelectedForkId(id);signal.resetSource();setHeld(false);setTrials([]);setStrikeCount(0);audio.current?.stop();setFeedback('Đã đổi âm thoa. Gõ để bắt đầu phép đo mới.')}
  function handleStrike(){setIsPowerOn(true);setHeld(false);const f=fork.freq*(1+(Math.random()-0.5)*0.012);signal.strike(f);setStrikeCount(n=>n+1);setFeedback('Âm thoa đang rung. Bấm Giữ dạng sóng (HOLD) ngay khi thấy sóng rõ.');if(soundEnabled)void audio.current?.play(f,0.18,3.3).catch(()=>setFeedback('Âm thanh không khả dụng; tín hiệu đo vẫn hoạt động. Bấm HOLD để ghi số liệu.'))}
  function handleToggleHold(){if(!strikeCount){setFeedback('Gõ âm thoa trước để tạo tín hiệu.');return}if(!isPowerOn){setFeedback('Bật dao động kí trước khi giữ sóng.');return}const held=signal.toggleHold();setHeld(held);setFeedback(held?(signal.heldEstimate?'Đã giữ sóng. Quan sát chu kì T rồi ghi kết quả.':'Sóng chưa đủ rõ. Đưa micro về 20 cm, giảm nhiễu còn 5%, gõ lại và giữ sóng sớm.'):'Đã tiếp tục quét sóng (AUTO).')}
  function handleRecordTrial(){if(!signal.isHeld){setFeedback('Hãy giữ dạng sóng trước khi ghi kết quả.');return}const result=signal.record(trials);if(!result){setFeedback('Chưa có phép đo hợp lệ, tín hiệu yếu/nhiễu hoặc lần gõ đã được ghi. Hãy gõ lại và điều chỉnh dao động kí.');return}setTrials(prev=>prev.some(t=>t.strikeId===result.strikeId)?prev:[...prev,result]);setFeedback(trials.length===2?'Đã đủ ba lần đo. So sánh giá trị trung bình với tần số ghi trên âm thoa.':'Đã ghi số liệu. Gõ lại âm thoa để thực hiện lần đo tiếp theo.')}
  function resetSession(){audio.current?.stop();signal.resetSource();setSelectedForkId('A');setDistanceCm(20);setNoiseLevel(0.05);setTimeDivMs(1);setVoltsDiv(1);setIsPowerOn(true);setHeld(false);setSound(true);setTrials([]);setStrikeCount(0);setViewResetCount(n=>n+1);setSelected({});setSubmitted(false);setFeedback('')}
  const avgT_ms=trials.length?mean(trials.map(t=>t.T_ms)):0
  const avgF=trials.length?mean(trials.map(t=>t.f_hz)):0
  const deltaF=trials.length?meanAbsoluteDeviation(trials.map(t=>t.f_hz)):0
  return {signal,clock,fork,selectedForkId,distanceCm,noiseLevel,timeDivMs,voltsDiv,isHeld,isPowerOn,soundEnabled,trials,selected,setSelected,submitted,setSubmitted,feedback,strikeCount,viewResetCount,resetView:()=>setViewResetCount(n=>n+1),heldEstimate:isHeld?signal.heldEstimate:null,restoreSettings:()=>{setDistanceCm(20);setNoiseLevel(0.05);setFeedback('Đã về điều kiện đo chuẩn. Gõ lại âm thoa và giữ sóng khi sóng còn rõ.')},avgT_ms,avgF,deltaF,setDistanceCm,setNoiseLevel,setTimeDivMs,setVoltsDiv,setIsPowerOn,setSoundEnabled,handleSelectFork,handleStrike,handleToggleHold,handleRecordTrial,clearTrials:()=>setTrials([]),resetSession}
}
export type SoundFrequencyController = ReturnType<typeof useSoundFrequencyController>

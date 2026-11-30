import { TRUE_SPEED_MS, END_CORRECTION_CM, TUBE_MIN_CM, TUBE_MAX_CM, RECORD_TOLERANCE_CM, FREQ_PRESETS, REARM_DISTANCE_CM } from './constants.ts'
import type { Frequency } from './constants.ts'
import type { ResonanceCalc, MeasurementSeries, MeasurementBook } from './types.ts'
export function clampPosition(cm:number) { return Math.round(Math.min(TUBE_MAX_CM,Math.max(TUBE_MIN_CM,cm))*10)/10 }
export function resonanceLength(freq:number,order:number) {
 if(!Number.isFinite(freq)||freq<=0||!Number.isInteger(order)||order<1) throw new RangeError('Invalid resonance parameters')
 return (2*order-1)*TRUE_SPEED_MS*100/(4*freq)-END_CORRECTION_CM
}
export function calcResonance(cm:number,freq:number):ResonanceCalc {
 if(!Number.isFinite(cm)||cm<TUBE_MIN_CM||cm>TUBE_MAX_CM||!Number.isFinite(freq)||freq<=0) throw new RangeError('Invalid tube parameters')
 const lambdaCm=TRUE_SPEED_MS*100/freq
 const order=Math.max(1,Math.round((2*(cm+END_CORRECTION_CM)/lambdaCm)+0.5))
 const offsetCm=cm-resonanceLength(freq,order)
 // Periodic damped resonator: quarter-wave maxima, no invented random measurement jitter.
 const phase=2*Math.PI*(cm+END_CORRECTION_CM)/lambdaCm
 const width=1.45
 const peak=1/(1+(lambdaCm/(2*Math.PI*width)*Math.cos(phase))**2)
 return {lambdaCm,loudness:0.08+0.92*peak,dbLevel:42+50*peak,order,offsetCm,isResonant:Math.abs(offsetCm)<=RECORD_TOLERANCE_CM+1e-9,nearPeak:Math.abs(offsetCm)<=0.7}
}
export function spatialDisplacement(distanceFromPistonCm:number,lambdaCm:number) { return Math.sin(2*Math.PI*distanceFromPistonCm/lambdaCm) }
export function emptySeries():MeasurementSeries { return {l1:[],l2:[],armed:true,lastPosition:null} }
export function emptyBook():MeasurementBook { return Object.fromEntries(FREQ_PRESETS.map(f=>[f,emptySeries()])) as MeasurementBook }
export function moveSeries(series:MeasurementSeries,cm:number):MeasurementSeries {
 return !series.armed&&series.lastPosition!==null&&Math.abs(cm-series.lastPosition)>=REARM_DISTANCE_CM ? {...series,armed:true} : series
}
export function nextOrder(series:MeasurementSeries):1|2|null { return series.l1.length<3?1:series.l2.length<3?2:null }
export function recordPosition(series:MeasurementSeries,cm:number,freq:Frequency,powered:boolean):{series:MeasurementSeries;message:string;ok:boolean} {
 const reject=(message:string)=>({series,message,ok:false})
 if(!powered)return reject('Bật máy phát trước khi đo.')
 const order=nextOrder(series)
 if(!order)return reject('Đã đủ sáu phép đo.')
 if(!series.armed)return reject('Hãy dịch pít-tông ra khỏi vùng cộng hưởng rồi tìm lại đỉnh âm để đo lần tiếp theo.')
 const res=calcResonance(cm,freq)
 if(res.order!==order)return reject(order===1?'Hãy bắt đầu từ phía thấp của ống, tìm đỉnh âm thứ nhất.':'Hãy tìm đỉnh âm tiếp theo ở phía trên vị trí l₁.')
 if(!res.isResonant)return reject('Âm chưa đạt cực đại. Dịch từng 0,1 cm và quan sát thanh độ to.')
 return {series:{...series,[order===1?'l1':'l2']:[...(order===1?series.l1:series.l2),cm],armed:false,lastPosition:cm},message:'Đã ghi phép đo. Dịch pít-tông ra xa đỉnh rồi tìm lại để đo tiếp.',ok:true}
}
const mean=(a:number[])=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null
const uncertainty=(a:number[],m:number|null)=>m===null?null:a.reduce((s,x)=>s+Math.abs(x-m),0)/a.length+0.05
export function summarize(series:MeasurementSeries,freq:Frequency){
 const l1=mean(series.l1),l2=mean(series.l2),u1=uncertainty(series.l1,l1),u2=uncertainty(series.l2,l2)
 const d=l1!==null&&l2!==null?l2-l1:null
 const v=d!==null&&d>0?2*freq*d/100:null
 const complete=series.l1.length===3&&series.l2.length===3
 const deltaD=u1!==null&&u2!==null?u1+u2:null
 // Frequency is exact in this simulator; ruler resolution 0.1 cm, half division uncertainty.
 const deltaV=deltaD!==null&&v!==null?2*freq*deltaD/100:null
 return {l1,l2,u1,u2,d,v,deltaD,deltaV,complete}
}
export function dragPosition(startCm:number,startY:number,y:number,pixelsPerCm:number,direction:1|-1){return clampPosition(startCm+(startY-y)*direction/Math.max(0.2,pixelsPerCm))}

import { captureSignal, estimateFrequency } from '../model/physics.ts'
import type { SignalFrame, ScopeEstimate, MeasurementTrial } from '../model/types.ts'
export function createSignalSession() {
  let strikeId=0, frequencyHz=440, elapsed=0, lastCapture=-Infinity
  let live: SignalFrame | null=null, held: SignalFrame | null=null, estimate: ScopeEstimate | null=null
  let revision=0
  const listeners = new Set<() => void>()
  function publish(){revision++; for(const listener of listeners)listener()}
  function subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener)}}
  let settings={distanceCm:20,noiseLevel:0.05,timeDivMs:1,voltsDiv:1,isPowerOn:true}
  function capture(){live=captureSignal(frequencyHz, energy(), settings.distanceCm, settings.noiseLevel, elapsed, settings.timeDivMs, strikeId);lastCapture=elapsed;publish()}
  function energy(){return strikeId ? Math.exp(-0.45*elapsed) * (elapsed<16 ? 1 : 0) : 0}
  function configure(patch:Partial<typeof settings>){settings={...settings,...patch};if(!settings.isPowerOn){held=null;estimate=null} if(!held)capture();else publish()}
  function strike(f:number){strikeId++;frequencyHz=f;elapsed=0;held=null;estimate=null;capture()}
  function advance(dt:number){elapsed+=Math.max(0,dt);if(!held && settings.isPowerOn && elapsed-lastCapture>=1/30)capture()}
  function toggleHold(){if(!settings.isPowerOn)return false;if(held){held=null;estimate=null;capture();return false} if(!live)capture();held=live;estimate=held?estimateFrequency(held):null;publish();return true}
  function resetSource(){strikeId=0;elapsed=0;held=null;estimate=null;capture()}
  function record(trials:readonly MeasurementTrial[]):MeasurementTrial|null {
    const frame=held??live
    if(!settings.isPowerOn || !frame || !frame.strikeId || trials.length>=3 || trials.some(t=>t.strikeId===frame.strikeId))return null
    const fit=held?estimate:estimateFrequency(frame)
    if(!fit)return null
    return {trial:trials.length+1,strikeId:frame.strikeId,T_ms:fit.periodMs,T_s:fit.periodMs/1000,f_hz:fit.frequencyHz,timeDivMs:frame.timeDivMs,voltsDiv:settings.voltsDiv,snrDb:fit.snrDb}
  }
  capture()
  return {subscribe,configure,strike,advance,toggleHold,record,resetSource,get energy(){return energy()},get elapsed(){return elapsed},get strikeAnim(){return Math.max(0,1-elapsed*2.2)*(strikeId?1:0)},get frame(){return held??live},get heldEstimate(){return estimate},get isHeld(){return held!==null},get settings(){return settings},get revision(){return revision}}
}
export type SignalSession = ReturnType<typeof createSignalSession>

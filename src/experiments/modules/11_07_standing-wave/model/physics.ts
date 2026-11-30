import type { SimConfig, WaveSystem, PhysicsMetrics, Profile, Observation } from './types.ts'
export const halfWave = (s:WaveSystem) => s==='fixed-fixed'||s==='open-open'
export function frequencyBounds(cfg: Pick<SimConfig,"system"|"L"|"v">){const f1=cfg.v/(cfg.L*(halfWave(cfg.system)?2:4));return {min:f1/2,max:f1*(halfWave(cfg.system)?7:10)}}
export function spatialShape(s:WaveSystem,n:number,u:number){return s==='open-open'?Math.cos(n*Math.PI*u):Math.sin(n*Math.PI*u/(halfWave(s)?1:2))}
export function computePhysics(cfg:SimConfig):PhysicsMetrics {
 if(![cfg.L,cfg.v,cfg.f].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('Invalid wave configuration')
 const half=halfWave(cfg.system), f1=cfg.v/(cfg.L*(half?2:4)), ratio=cfg.f/f1
 const modeNumber=half?Math.max(1,Math.round(ratio)):Math.max(1,2*Math.round((ratio-1)/2)+1)
 const fResonant=modeNumber*f1,detune=Math.abs(ratio-modeNumber),isResonant=detune<=0.035
 const nodePositions:number[]=[],antiPositions:number[]=[]
 if(cfg.system==='fixed-fixed'){for(let i=0;i<=modeNumber;i++)nodePositions.push(i/modeNumber);for(let i=0;i<modeNumber;i++)antiPositions.push((i+0.5)/modeNumber)}
 else if(cfg.system==='open-open'){for(let i=0;i<modeNumber;i++)nodePositions.push((i+0.5)/modeNumber);for(let i=0;i<=modeNumber;i++)antiPositions.push(i/modeNumber)}
 else{for(let i=0;i<(modeNumber+1)/2;i++){nodePositions.push(2*i/modeNumber);antiPositions.push((2*i+1)/modeNumber)}}
 const r=cfg.f/fResonant,zeta=0.035,resAmplitude=Math.min(1,2*zeta/Math.hypot(1-r*r,2*zeta*r))
 return {f1,modeNumber,fResonant,detune,isResonant,resAmplitude,lambda:cfg.v/cfg.f,modalLambda:cfg.v/fResonant,nodePositions,antiPositions,allowedModes:half?[1,2,3,4,5,6]:[1,3,5,7,9]}
}
// Idealized teaching model: a dominant damped eigenmode, with neighboring modes blended away from exact resonance.
// Every basis function satisfies homogeneous boundary conditions. At exact resonance the ideal eigenmode is isolated.
export function createProfile(cfg:SimConfig,metrics:PhysicsMetrics,segments:number):Profile {
 if(!Number.isInteger(segments)||segments<1)throw new RangeError('Invalid sample count')
 const {modeNumber:n,f1,detune}=metrics, stride=halfWave(cfg.system)?1:2
 const modes=[n-stride,n,n+stride].filter(k=>k>0)
 const blend=Math.min(1,detune/0.2), zeta=0.035
 const terms=modes.map(k=>{const r=cfg.f/(k*f1),a=1-r*r,b=2*zeta*r,d=a*a+b*b;const w=k===n?1:0.28*blend;return {k,re:w*2*zeta*a/d,im:-w*2*zeta*b/d}})
 // Rotate reference phase so dominant mode is at its crest at phase 0; global amplitude is bounded for visualization.
 const dominant=terms.find(t=>t.k===n)!, angle=Math.atan2(dominant.im,dominant.re),c=Math.cos(angle),s=Math.sin(angle)
 const scale=Math.max(1,terms.reduce((sum,t)=>sum+Math.hypot(t.re,t.im),0))
 const real=new Float64Array(segments+1),imag=new Float64Array(segments+1),amplitude=new Float64Array(segments+1)
 for(let i=0;i<=segments;i++){const u=i/segments;for(const t of terms){const p=spatialShape(cfg.system,t.k,u)/scale;real[i]+=(t.re*c+t.im*s)*p;imag[i]+=(t.im*c-t.re*s)*p}amplitude[i]=Math.hypot(real[i],imag[i])}
 return {real,imag,amplitude}
}
export function sampleProfile(profile:Profile,u:number,phase:number){const p=Math.max(0,Math.min(1,u))*(profile.real.length-1),i=Math.floor(p),j=Math.min(i+1,profile.real.length-1),t=p-i;return ((1-t)*profile.real[i]+t*profile.real[j])*Math.cos(phase)-((1-t)*profile.imag[i]+t*profile.imag[j])*Math.sin(phase)}
export function observe(cfg:SimConfig,m:PhysicsMetrics):Observation|null {if(!m.isResonant)return null;return {system:cfg.system,L:cfg.L,v:cfg.v,f:cfg.f,mode:m.modeNumber,nodes:m.nodePositions.length,antinodes:m.antiPositions.length,lambda:m.modalLambda,estimatedV:(cfg.L*(halfWave(cfg.system)?2:4)/m.modeNumber)*cfg.f}}
export function appendObservation(rows:Observation[],row:Observation){return [...rows.filter(r=>!(r.system===row.system&&r.mode===row.mode&&Math.abs(r.L-row.L)<1e-8&&Math.abs(r.v-row.v)<1e-8)),row]}
export function advanceVisualPhase(phase:number,dt:number,playing:boolean,slow:boolean){return playing?(phase+Math.max(0,Math.min(dt,0.05))*(slow?2.4:7.5))%(2*Math.PI):phase}

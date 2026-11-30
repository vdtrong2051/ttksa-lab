import type { SignalFrame, ScopeEstimate } from './types.ts'
export const SAMPLE_RATE = 24000
export function captureSignal(frequencyHz: number, energy: number, distanceCm: number, noiseLevel: number, elapsed: number, timeDivMs: number, strikeId: number): SignalFrame {
  const count = Math.round(SAMPLE_RATE * 10 * timeDivMs / 1000) + 1
  const samples = new Float64Array(count)
  const amplitude = 2.6 * energy * Math.min(2.2, 20 / Math.max(5, distanceCm))
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE
    const noise = noiseLevel * 1.1 * (0.4 * Math.sin(2*Math.PI*137*t + elapsed*20) + 0.3 * Math.sin(2*Math.PI*820*t + elapsed*52) + (Math.random()-0.5)*0.6)
    samples[i] = amplitude * Math.exp(-0.45*t) * Math.sin(2*Math.PI*frequencyHz*t) + noise
  }
  return { samples, sampleRate: SAMPLE_RATE, strikeId, timeDivMs, signalActive: energy > 0.015 }
}
// Fit a sinusoid with free sine/cosine coefficients and DC offset. Search the instrument band,
// not the chosen fork frequency. Least-squares residual is the quality indicator.
export function estimateFrequency(frame: SignalFrame): ScopeEstimate | null {
  const {samples, sampleRate} = frame
  if (!frame.strikeId || !frame.signalActive || samples.length < 100 || !Number.isFinite(sampleRate) || sampleRate <= 0) return null
  const n = samples.length
  let sum=0, sumSq=0
  for (const y of samples) { if (!Number.isFinite(y)) return null; sum+=y; sumSq+=y*y }
  const variance = sumSq-sum*sum/n
  if (variance/n < 0.0004) return null
  function residual(f: number) {
    let ss=0,cc=0,sc=0,sy=0,cy=0,sm=0,cm=0
    const angle=2*Math.PI*f/sampleRate
    for(let i=0;i<n;i++) {const a=Math.sin(angle*i), b=Math.cos(angle*i), y=samples[i]; ss+=a*a;cc+=b*b;sc+=a*b;sy+=a*y;cy+=b*y;sm+=a;cm+=b}
    ss-=sm*sm/n;cc-=cm*cm/n;sc-=sm*cm/n;sy-=sm*sum/n;cy-=cm*sum/n
    const det=ss*cc-sc*sc
    if(det<=1e-12)return Infinity
    return Math.max(0,variance-(cc*sy*sy-2*sc*sy*cy+ss*cy*cy)/det)
  }
  let best=200, err=Infinity
  for(let f=200;f<=600;f+=4){const e=residual(f);if(e<err){err=e;best=f}}
  const coarse=best
  for(let f=Math.max(200,coarse-4);f<=Math.min(600,coarse+4);f+=0.2){const e=residual(f);if(e<err){err=e;best=f}}
  const snrDb=10*Math.log10(Math.max(1e-12,variance-err)/Math.max(1e-12,err))
  if(snrDb<12 || (n-1)/sampleRate*best<1.05 || best<=200 || best>=600) return null
  return {frequencyHz:best,periodMs:1000/best,snrDb}
}

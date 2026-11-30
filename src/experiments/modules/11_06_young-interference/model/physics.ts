import type { YoungConfig, Observation } from './types.ts'

export function wavelengthToRGB(nm: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;

  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    r = 0;
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    r = 0;
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
    b = 0;
  } else if (nm >= 645 && nm <= 760) {
    r = 1;
    g = 0;
    b = 0;
  }

  // Suy giảm độ nhạy mắt ở hai rìa phổ tím/đỏ
  let factor = 1.0;
  if (nm >= 380 && nm < 420) {
    factor = 0.35 + (0.65 * (nm - 380)) / (420 - 380);
  } else if (nm > 700 && nm <= 760) {
    factor = 0.35 + (0.65 * (760 - nm)) / (760 - 700);
  }

  const gamma = 0.8;
  return [
    r > 0 ? Math.pow(r * factor, gamma) : 0,
    g > 0 ? Math.pow(g * factor, gamma) : 0,
    b > 0 ? Math.pow(b * factor, gamma) : 0,
  ];
}

export function rgbToHex(rgb: [number, number, number]): string {
  const toHex = (v: number) =>
    Math.min(255, Math.max(0, Math.round(v * 255)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(rgb[0])}${toHex(rgb[1])}${toHex(rgb[2])}`;
}

export function getColorName(nm: number): string {
  if (nm < 435) return 'Tím';
  if (nm < 485) return 'Chàm / Lam';
  if (nm < 510) return 'Lam lục';
  if (nm < 565) return 'Lục';
  if (nm < 595) return 'Vàng';
  if (nm < 630) return 'Cam';
  return 'Đỏ';
}


const white = Array.from({ length: 61 }, (_, i) => 380 + i * 380 / 60)
const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b)
const lcm = (a: number, b: number): number => a / gcd(a, b) * b
export function wavelengths(cfg: YoungConfig): number[] {
  if (cfg.mode === 'white') return white.slice()
  return [cfg.lambda1, cfg.lambda2, cfg.lambda3].slice(0, cfg.mode === 'single' ? 1 : cfg.mode === 'double' ? 2 : 3)
}
export function spacing(nm: number, D: number, a: number): number {
  if (![nm,D,a].every(Number.isFinite) || nm <= 0 || D <= 0 || a <= 0) throw new RangeError('Invalid optics geometry')
  return nm * D / (1000 * a)
}
export function envelope(x: number, nm: number, cfg: YoungConfig): number {
  if (!cfg.showDiffraction) return 1
  const u = Math.PI * x / (8 * spacing(nm, cfg.D, cfg.a))
  if (Math.abs(u) < 1e-9) return 1
  return (Math.sin(u) / u) ** 2
}
export function intensity(x: number, nm: number, cfg: YoungConfig): number {
  if (!cfg.isPowerOn) return 0
  return Math.cos(Math.PI * x / spacing(nm, cfg.D, cfg.a)) ** 2 * envelope(x,nm,cfg)
}
export function metrics(cfg: YoungConfig) {
  const nm = wavelengths(cfg)
  const spacings = nm.map(n => spacing(n,cfg.D,cfg.a))
  const coinc = (ns: number[]) => spacing(ns.reduce(lcm),cfg.D,cfg.a)
  const coincidence = cfg.mode === 'double' || cfg.mode === 'triple' ? coinc(nm) : null
  const pairs = cfg.mode === 'triple' ? [[0,1],[1,2],[0,2]].map(([a,b]) => ({ label: `${a+1}–${b+1}`, value: coinc([nm[a],nm[b]]) })) : []
  return { spacings, coincidence, pairs, whiteWidth: spacing(760-380,cfg.D,cfg.a) }
}
export interface OpticalProfile {
  width: number
  count: number
  rgb: Uint8ClampedArray
  layers: Uint8ClampedArray[]
  intensity: Float32Array
}
// Independent wavelengths add intensities, not electric-field amplitudes.
// White balance is display-only; intensity is a separate normalized physical quantity.
export function createProfile(cfg: YoungConfig): OpticalProfile {
  if (!Number.isFinite(cfg.viewWidthMm) || cfg.viewWidthMm <= 0) throw new RangeError('Invalid view width')
  const nm = wavelengths(cfg)
  const colors = nm.map(wavelengthToRGB)
  const spacings = nm.map(n => spacing(n,cfg.D,cfg.a))
  const iMin = Math.min(...spacings)
  const count = Math.min(8193,Math.max(1025,2*Math.ceil(cfg.viewWidthMm / iMin * 8) + 1))
  const rgb = new Uint8ClampedArray(count*3)
  const layers = cfg.mode === 'white' || cfg.mode === 'single' ? [] : nm.map(() => new Uint8ClampedArray(count*3))
  const intensities = new Float32Array(count)
  const sums = [0,1,2].map(c => colors.reduce((total,color)=>total+color[c],0))
  const normal = Math.max(1,...sums)
  for (let p=0;p<count;p++) {
    const x=(p/(count-1)-0.5)*cfg.viewWidthMm
    const sum=[0,0,0]
    let energy=0
    for (let j=0;j<nm.length;j++) {
      const u=Math.PI*x/spacings[j]
      const v=u/8
      const env=cfg.showDiffraction&&Math.abs(v)>=1e-9?(Math.sin(v)/v)**2:1
      const val=cfg.isPowerOn?Math.cos(u)**2*env:0
      energy+=val
      for(let c=0;c<3;c++) {
        sum[c]+=colors[j][c]*val
        if(layers[j]) layers[j][p*3+c]=255*colors[j][c]*val
      }
    }
    intensities[p]=energy/nm.length
    for(let c=0;c<3;c++) rgb[p*3+c]=255*sum[c]/(cfg.mode==='white'?Math.max(1e-9,sums[c]):normal)
  }
  return { width: cfg.viewWidthMm, count, rgb, layers, intensity: intensities }
}
export function measure(cfg: YoungConfig, first: number, second: number, intervals: number, channel: number): Observation | null {
  const ns=wavelengths(cfg)
  if(!cfg.isPowerOn || cfg.mode==='white' || !Number.isInteger(channel) || channel<0 || channel>=ns.length || !Number.isInteger(intervals) || intervals<1 || intervals>100) return null
  if(![first,second].every(x=>Number.isFinite(x)&&Math.abs(x)<=cfg.viewWidthMm/2) || first===second) return null
  const predicted=spacing(ns[channel],cfg.D,cfg.a)
  const measured=Math.abs(second-first)/intervals
  return { mode:cfg.mode,a:cfg.a,D:cfg.D,wavelengths:ns,width:cfg.viewWidthMm,channel,first,second,intervals,measured,predicted,errorPercent:100*Math.abs(measured-predicted)/predicted }
}

// Wavelengths that have a constructive-interference order at the probe, ideal paraxial model.
export function whiteProbe(cfg: YoungConfig, x: number): number[] {
  if (Math.abs(x)<1e-9) return []
  const numerator=Math.abs(x)*1000*cfg.a/cfg.D
  const first=Math.max(1,Math.ceil(numerator/760))
  const last=Math.floor(numerator/380)
  return Array.from({length:Math.max(0,last-first+1)},(_,i)=>numerator/(first+i))
}

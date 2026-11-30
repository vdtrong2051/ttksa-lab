import type { SimConfig, WaveSystem } from './types'
export const SYSTEM_LABELS: Record<WaveSystem,string> = {'fixed-fixed':'Dây hai đầu cố định','fixed-free':'Dây một đầu tự do','open-open':'Ống hai đầu hở','closed-open':'Ống một đầu kín'}
export const SYSTEM_DEFAULTS = {'fixed-fixed':{system:'fixed-fixed',L:1.2,v:48,f:60},'fixed-free':{system:'fixed-free',L:1.2,v:48,f:50},'open-open':{system:'open-open',L:0.5,v:340,f:680},'closed-open':{system:'closed-open',L:0.5,v:340,f:510}} as const
export const PRESETS = {lab:SYSTEM_DEFAULTS['fixed-fixed'],guitar:{system:'fixed-fixed',L:0.65,v:429,f:330},flute:{system:'open-open',L:0.39,v:340,f:436},clarinet:{system:'closed-open',L:0.17,v:340,f:500}} as const
export const initialConfig: SimConfig = {...SYSTEM_DEFAULTS['fixed-fixed'],isPlaying:true,slowMo:false,showEnvelope:true,showMarkers:true}

export type WaveSystem = 'fixed-fixed' | 'fixed-free' | 'open-open' | 'closed-open'
export interface SimConfig { system: WaveSystem; L: number; v: number; f: number; isPlaying: boolean; slowMo: boolean; showEnvelope: boolean; showMarkers: boolean }
export interface PhysicsMetrics { f1: number; modeNumber: number; fResonant: number; detune: number; isResonant: boolean; resAmplitude: number; lambda: number; modalLambda: number; nodePositions: number[]; antiPositions: number[]; allowedModes: number[] }
export interface Profile { real: Float64Array; imag: Float64Array; amplitude: Float64Array }
export interface Observation { system: WaveSystem; L: number; v: number; f: number; mode: number; nodes: number; antinodes: number; lambda: number; estimatedV: number }

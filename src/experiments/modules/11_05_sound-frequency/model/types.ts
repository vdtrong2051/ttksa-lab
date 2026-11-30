export interface MeasurementTrial {
  trial: number
  strikeId: number
  T_ms: number
  T_s: number
  f_hz: number
  timeDivMs: number
  voltsDiv: number
  snrDb: number
}
export interface SignalFrame {
  samples: Float64Array
  sampleRate: number
  strikeId: number
  timeDivMs: number
  signalActive: boolean
}
export interface ScopeEstimate { frequencyHz: number; periodMs: number; snrDb: number }

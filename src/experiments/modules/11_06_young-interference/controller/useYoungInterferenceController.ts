import { useState } from 'react'
import type { FoundationSessionState } from '../model/types'

export function useYoungInterferenceController() {
  const [state, setState] = useState<FoundationSessionState>({ diagnosticCount: 0 })
  return {
    state,
    recordDiagnostic: () => setState(current => ({ diagnosticCount: current.diagnosticCount + 1 })),
    resetSession: () => setState({ diagnosticCount: 0 }),
  }
}
export type YoungInterferenceController = ReturnType<typeof useYoungInterferenceController>

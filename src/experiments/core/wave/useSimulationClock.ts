import { useState } from "react";
import { createSimulationClock } from "./simulationClock";
// Caller drives tick from its single RAF/useFrame; no autonomous loop.
export function useSimulationClock() {
  const [clock] = useState(createSimulationClock);
  return clock;
}

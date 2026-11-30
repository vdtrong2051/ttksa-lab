export function createSimulationClock() {
  let elapsed = 0;
  let last: number | undefined;
  let running = false;
  return {
    play() { if (!running) { running = true; last = undefined; } },
    pause() { running = false; last = undefined; },
    reset() { running = false; elapsed = 0; last = undefined; },
    tick(timestampMs: number) {
      if (!Number.isFinite(timestampMs)) throw new RangeError("Invalid timestamp");
      if (running) {
        if (last !== undefined && timestampMs < last) return elapsed;
        if (last !== undefined) elapsed += (timestampMs - last) / 1000;
        last = timestampMs;
      }
      return elapsed;
    },
    get elapsedSeconds() { return elapsed; },
    get running() { return running; },
  };
}

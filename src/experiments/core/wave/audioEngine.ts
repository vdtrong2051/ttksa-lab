// One engine per mounted experiment; call play only from an explicit user gesture.
export function createAudioEngine() {
  let context: AudioContext | undefined;
  let voice: { oscillator: OscillatorNode; gain: GainNode } | undefined;
  let generation = 0;
  let disposed = false;
  function stop() {
    generation++;
    if (!voice) return;
    const current = voice; voice = undefined;
    try { current.oscillator.stop(); } catch { /* already ended */ }
    current.oscillator.disconnect(); current.gain.disconnect();
  }
  async function play(frequencyHz: number, volume = 0.08, durationSeconds?: number) {
    if (disposed) throw new Error("Audio engine disposed");
    if (!Number.isFinite(frequencyHz) || frequencyHz <= 0 || !Number.isFinite(volume) || volume < 0 || volume > 0.2) throw new RangeError("Invalid tone parameters");
    if (durationSeconds !== undefined && (!Number.isFinite(durationSeconds) || durationSeconds <= 0)) throw new RangeError("Invalid duration");
    stop(); const token = generation;
    const active = context ?? (context = new AudioContext());
    await active.resume();
    if (disposed || token !== generation) return;
    const oscillator = active.createOscillator(); const gain = active.createGain();
    oscillator.frequency.value = frequencyHz; gain.gain.value = volume;
    oscillator.connect(gain); gain.connect(active.destination);
    try {
      if (durationSeconds !== undefined && volume > 0) {
        const now = active.currentTime;
        gain.gain.setValueAtTime(Math.max(0.00001, volume), now);
        gain.gain.exponentialRampToValueAtTime(0.00001, now + durationSeconds);
      }
      oscillator.start(); voice = { oscillator, gain };
      if (durationSeconds !== undefined) {
        oscillator.onended = () => { if (voice?.oscillator === oscillator) stop(); };
        oscillator.stop(active.currentTime + durationSeconds);
      }
    }
    catch (error) { if (voice?.oscillator === oscillator) voice = undefined; oscillator.disconnect(); gain.disconnect(); throw error; }
  }
  function updateTone(frequencyHz: number, volume: number) {
    if (!Number.isFinite(frequencyHz) || frequencyHz <= 0 || !Number.isFinite(volume) || volume < 0 || volume > 0.2) throw new RangeError("Invalid tone parameters");
    if (!voice || !context) return;
    voice.oscillator.frequency.setTargetAtTime(frequencyHz, context.currentTime, 0.025);
    voice.gain.gain.setTargetAtTime(volume, context.currentTime, 0.04);
  }
  async function dispose() {
    if (disposed) return;
    disposed = true; stop(); const active = context; context = undefined;
    if (active && active.state !== "closed") await active.close();
  }
  return { play, stop, dispose, updateTone };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { mean, meanAbsoluteDeviation, relativeErrorPercent } from '../src/experiments/core/wave/measurementMath.ts';
import { periodSeconds, wavelengthMeters, speedFromResonance } from '../src/experiments/core/wave/waveMath.ts';
import { createSimulationClock } from '../src/experiments/core/wave/simulationClock.ts';
import { createAudioEngine } from '../src/experiments/core/wave/audioEngine.ts';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, `${a} != ${b}`);
test('mean, deviation, relative error',()=>{near(mean([1,2,3]),2); near(meanAbsoluteDeviation([1,2,3]),2/3);near(relativeErrorPercent(102,100),2);assert.throws(()=>mean([]));assert.throws(()=>mean([NaN]));assert.throws(()=>relativeErrorPercent(1,0));});
test('period, wavelength, resonance and invalid input',()=>{near(periodSeconds(440),1/440);near(wavelengthMeters(340,500),.68);near(speedFromResonance(500,.158,.498),340);assert.throws(()=>periodSeconds(0));assert.throws(()=>speedFromResonance(500,.5,.1));});
test('simulation clock excludes paused interval and resets',()=>{const c=createSimulationClock();c.play();c.tick(100);near(c.tick(600),.5);c.pause();near(c.tick(4000),.5);c.play();c.tick(5000);near(c.tick(5250),.75);c.reset();near(c.tick(9000),0);});
test('audio lifecycle with mock context, voice replacement and disposal',async()=>{let started=0,stopped=0,closed=0;globalThis.AudioContext=class { state='running';destination={};async resume(){} createOscillator(){return {frequency:{value:0},connect(){},disconnect(){},start(){started++},stop(){stopped++}}}createGain(){return {gain:{value:0},connect(){},disconnect(){}}}async close(){closed++;this.state='closed'}};try {const audio=createAudioEngine();await audio.play(440);await audio.play(500);assert.equal(started,2);assert.equal(stopped,1);audio.stop();await audio.dispose();await audio.dispose();assert.equal(stopped,2);assert.equal(closed,1);await assert.rejects(audio.play(440));}finally{delete globalThis.AudioContext}});
test('audio stop cancels a pending resume',async()=>{let release;let started=0;globalThis.AudioContext=class{state='running';destination={};resume(){return new Promise(r=>{release=r})}createOscillator(){started++;throw new Error('unexpected')}async close(){this.state='closed'}};try{const a=createAudioEngine();const pending=a.play(440);a.stop();release();await pending;assert.equal(started,0);await a.dispose()}finally{delete globalThis.AudioContext}});

test('clock ignores backward timestamps and repeated play',()=>{const c=createSimulationClock();c.play();c.tick(100);c.play();near(c.tick(200),.1);near(c.tick(150),.1);near(c.tick(300),.2);});

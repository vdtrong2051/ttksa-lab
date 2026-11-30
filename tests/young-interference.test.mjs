import test from 'node:test';
import assert from 'node:assert/strict';
import {spacing,envelope,intensity,metrics,createProfile,measure,whiteProbe} from '../src/experiments/modules/11_06_young-interference/model/physics.ts';
import {initialConfig} from '../src/experiments/modules/11_06_young-interference/model/constants.ts';
const cfg=(p={})=>({...initialConfig,isPowerOn:true,...p});
const near=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('units, bright/dark fringes, symmetry and invalid geometry',()=>{
  near(spacing(600,1.5,.5),1.8);
  for(const k of [-3,-2,-1,0,1,2,3]){
    near(intensity(k*1.8,600,cfg()),1);near(intensity((k+.5)*1.8,600,cfg()),0);
  }
  assert.throws(()=>spacing(600,1.5,0));
});
test('diffraction envelope wavelength-dependent, exact first zeros',()=>{
  const c=cfg({showDiffraction:true});
  near(envelope(0,600,c),1);near(envelope(8*spacing(600,c.D,c.a),600,c),0);
  assert.ok(Math.abs(envelope(4,400,c)-envelope(4,600,c))>.1);
});
test('double and triple coincidence, pair distances and white spectral width',()=>{
  const d=metrics(cfg({mode:'double',lambda1:400,lambda2:600}));near(d.coincidence,3.6);
  const t=metrics(cfg({mode:'triple',lambda1:400,lambda2:600,lambda3:500}));near(t.coincidence,18);
  assert.equal(t.pairs.length,3);near(t.pairs[0].value,3.6);
  near(metrics(cfg({mode:'white',a:1,D:2})).whiteWidth,.76);
});
test('shared profile dark when off and white-balanced center',()=>{
  for(const mode of ['single','double','triple','white']){
    const p=createProfile(cfg({mode,isPowerOn:false}));assert.ok(p.rgb.every(x=>x===0));assert.ok(p.intensity.every(x=>x===0));
    const on=createProfile(cfg({mode}));const mid=(on.count-1)/2;near(on.intensity[mid],1);
    if(mode==='white')assert.deepEqual(Array.from(on.rgb.slice(mid*3,mid*3+3)),[255,255,255]);
    assert.ok(on.intensity.every(x=>x>=0&&x<=1));
  }
});
test('profile samples match intensity and are symmetric',()=>{
  const c=cfg({mode:'triple',showDiffraction:true});const p=createProfile(c);
  for(const j of [0,17,111,(p.count-1)/2,p.count-1]){
    const x=(j/(p.count-1)-.5)*p.width;
    near(p.intensity[j],[c.lambda1,c.lambda2,c.lambda3].reduce((s,n)=>s+intensity(x,n,c),0)/3,1e-6);
    near(p.intensity[j],p.intensity[p.count-1-j],1e-6);
  }
  assert.equal(p.layers.length,3);
});
test('measurement derives spacing from selected coordinates; no theoretical auto-fill',()=>{
  const r=measure(cfg(),0,7.2,4,0);near(r.measured,1.8);near(r.errorPercent,0);
  near(measure(cfg(),0,7,4,0).measured,1.75);
  for(const [c,x,y,n,ch] of [[cfg({isPowerOn:false}),0,1,1,0],[cfg({mode:'white'}),0,1,1,0],[cfg(),0,0,1,0],[cfg(),0,100,1,0],[cfg(),0,1,0,0],[cfg(),0,1,1,1]])assert.equal(measure(c,x,y,n,ch),null);
});
test('white probe wavelengths satisfy integer bright orders and are bounded',()=>{
  const c=cfg({mode:'white'});const ns=whiteProbe(c,3.6);assert.ok(ns.length>0);
  for(const n of ns){assert.ok(n>=380&&n<=760);const k=3.6/spacing(n,c.D,c.a);near(k,Math.round(k));}
  assert.deepEqual(whiteProbe(c,0),[]);
});
test('resolution bounded at extreme settings; all values finite',()=>{
  const p=createProfile(cfg({mode:'white',a:2,D:.5,viewWidthMm:60}));assert.ok(p.count<=8193&&p.count%2===1);assert.ok(p.intensity.every(Number.isFinite));
});

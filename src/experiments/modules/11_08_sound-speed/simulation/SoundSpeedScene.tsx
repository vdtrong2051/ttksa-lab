import {Component,Suspense,useState,useRef,useEffect,useMemo} from 'react'
import type {ReactNode} from 'react'
import * as THREE from 'three'
import {useFrame,useThree} from '@react-three/fiber'
import type {ThreeEvent} from '@react-three/fiber'
import {Environment,ContactShadows,Grid} from '@react-three/drei'
import {FREQ_PRESETS,TUBE_MAX_CM} from '../model/constants'
import type {Frequency} from '../model/constants'
import type {ResonanceCalc} from '../model/types'
import {spatialDisplacement} from '../model/physics'
const TUBE_VISUAL_H = 5.2;
const WAVE_SEGS = 80;
// Optional HDR lighting: do not block the instrument if the preset is unavailable.
class EnvironmentFallback extends Component<{children:ReactNode},{failed:boolean}>{
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?null:this.props.children}
}

export default function SoundSpeed3DScene({
  pistonCm,
  freq,
  isPowerOn,
  res,
  onStartDrag,
  onTogglePower,
  onCycleFreq,
}: {
  pistonCm: number;
  freq: Frequency;
  isPowerOn: boolean;
  res: ResonanceCalc;
  onStartDrag: (clientY: number, direction: 1 | -1, pixelsPerCm: number, pointerId:number) => void;
  onTogglePower: () => void;
  onCycleFreq: () => void;
}) {
  const speakerConeRef = useRef<THREE.Mesh>(null);
  const phaseRef = useRef(0);
  const [hoveredPart, setHoveredPart] = useState<'piston' | 'handle' | 'power' | 'knob' | null>(null);

  const {camera,gl,invalidate}=useThree()
  const ledMaterial=useRef<THREE.MeshBasicMaterial>(null)
  const waveRef=useRef<THREE.Line>(null)
  const env1Ref=useRef<THREE.Line>(null)
  const env2Ref=useRef<THREE.Line>(null)
  const lastGeometry=useRef('')
  const spatialCache=useRef(new Float32Array(WAVE_SEGS+1))
  // Màn hình LED 3D hiển thị tần số thật trên máy phát
  const { ledCanvas, ledTexture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    return { ledCanvas: canvas, ledTexture: tex };
  }, []);

  useEffect(() => {
    const ctx = ledCanvas.getContext('2d');
    if (!ctx) return;
    ctx.shadowBlur=0;
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 92);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (isPowerOn) {
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 12;
      ctx.font = 'bold 46px monospace';
      ctx.fillText(`${freq} Hz`, 128, 50);
    } else {
      ctx.fillStyle = '#334155';
      ctx.shadowBlur = 0;
      ctx.font = 'bold 34px monospace';
      ctx.fillText('OFF', 128, 50);
    }
    if(ledMaterial.current?.map) ledMaterial.current.map.needsUpdate = true;
    invalidate();
  }, [freq, isPowerOn, ledCanvas, invalidate]);

  useEffect(() => {
    return () => ledTexture.dispose();
  }, [ledTexture]);

  // Sóng dừng bên trong cột khí
  const { waveLine, env1Line, env2Line, waveGeom, env1Geom, env2Geom } = useMemo(() => {
    const gW = new THREE.BufferGeometry();
    const g1 = new THREE.BufferGeometry();
    const g2 = new THREE.BufferGeometry();
    gW.setAttribute('position', new THREE.BufferAttribute(new Float32Array((WAVE_SEGS + 1) * 3), 3));
    g1.setAttribute('position', new THREE.BufferAttribute(new Float32Array((WAVE_SEGS + 1) * 3), 3));
    g2.setAttribute('position', new THREE.BufferAttribute(new Float32Array((WAVE_SEGS + 1) * 3), 3));

    const mW = new THREE.LineBasicMaterial({ color: '#e879f9' });
    const mE = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.45 });

    return {
      waveGeom: gW,
      env1Geom: g1,
      env2Geom: g2,
      waveLine: Object.assign(new THREE.Line(gW, mW),{frustumCulled:false}),
      env1Line: Object.assign(new THREE.Line(g1, mE),{frustumCulled:false}),
      env2Line: Object.assign(new THREE.Line(g2, mE),{frustumCulled:false}),
    };
  }, []);

  useEffect(() => {
    return () => {
      waveGeom.dispose();
      waveLine.material.dispose();
      env1Line.material.dispose();
      env1Geom.dispose();
      env2Geom.dispose();
    };
  }, [waveGeom, env1Geom, env2Geom, waveLine, env1Line]);

  const tubeBottomY = -1.6;
  const pistonY = tubeBottomY + (pistonCm / TUBE_MAX_CM) * TUBE_VISUAL_H;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.033);
    if (isPowerOn) {
      phaseRef.current += dt * 10;
    }

    const cosT = Math.cos(phaseRef.current);

    if (speakerConeRef.current) {
      speakerConeRef.current.position.y = isPowerOn ? -1.78 + 0.025 * cosT : -1.78;
    }

    const w=waveRef.current,e1=env1Ref.current,e2=env2Ref.current;
    if(!isPowerOn||!w||!e1||!e2)return;
    const wAttr = w.geometry.attributes.position as THREE.BufferAttribute;
    const e1Attr = e1.geometry.attributes.position as THREE.BufferAttribute;
    const e2Attr = e2.geometry.attributes.position as THREE.BufferAttribute;
    const key=`${pistonCm}:${freq}`;
    const staticChanged=lastGeometry.current!==key;
    const colHeight3D = Math.max(0.02, (pistonCm / TUBE_MAX_CM) * TUBE_VISUAL_H);
    const amp = 0.05 + 0.24 * res.loudness;
    for(let i=0;i<=WAVE_SEGS;i++){
      if(staticChanged){
        const u=i/WAVE_SEGS;
        const y=tubeBottomY+u*colHeight3D;
        spatialCache.current[i]=spatialDisplacement((1-u)*pistonCm,res.lambdaCm)*amp;
        const envelope=Math.abs(spatialCache.current[i]);
        e1Attr.setXYZ(i,envelope,y,0);e2Attr.setXYZ(i,-envelope,y,0);
      }
      const u=i/WAVE_SEGS;
      const x=spatialCache.current[i]*cosT;
      wAttr.setXYZ(i,x,tubeBottomY+u*colHeight3D,0);
    }
    wAttr.needsUpdate=true;
    if(staticChanged){e1Attr.needsUpdate=true;e2Attr.needsUpdate=true;lastGeometry.current=key;}

  });

  const pulleyY = tubeBottomY + TUBE_VISUAL_H + 0.35;
  const ropeInsideLen = Math.max(0.05, pulleyY - pistonY);
  const ropeOutsideLen = 1.6 + (pistonCm / TUBE_MAX_CM) * 3.1;
  const handleY = pulleyY - ropeOutsideLen;
  const knobAngle = ((FREQ_PRESETS.indexOf(freq) + 1) / FREQ_PRESETS.length) * Math.PI * 1.4;

  function startDrag(e:ThreeEvent<PointerEvent>,direction:1|-1){
    e.stopPropagation();
    if(e.button!==0)return;
    const y=direction===1?pistonY:handleY;
    const x=direction===1?0:0.32;
    const a=new THREE.Vector3(x,y-0.5,0).project(camera);
    const b=new THREE.Vector3(x,y-0.5+(direction===1?TUBE_VISUAL_H:3.1)/TUBE_MAX_CM,0).project(camera);
    const pixelsPerCm=Math.max(0.2,Math.abs(b.y-a.y)*gl.domElement.getBoundingClientRect().height/2);
    onStartDrag(e.clientY,direction,pixelsPerCm,e.pointerId);
  }
  const handlePistonDown=(e:ThreeEvent<PointerEvent>)=>startDrag(e,1);
  const handleRopeDown=(e:ThreeEvent<PointerEvent>)=>startDrag(e,-1);
  return (
    <group position={[0, -0.5, 0]}>
      <directionalLight position={[6, 10, 8]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[-3, 2, 4]} color="#c084fc" intensity={0.7} />
      <ambientLight intensity={0.55} />
      <EnvironmentFallback><Suspense fallback={null}><Environment preset="studio" /></Suspense></EnvironmentFallback>

      {/* MẶT BÀN */}
      <mesh position={[0, -2.15, 0]} receiveShadow>
        <boxGeometry args={[14, 0.3, 6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      <Grid position={[0, -1.99, 0]} args={[14, 6]} cellSize={0.5} cellThickness={0.7} cellColor="#cbd5e1" sectionSize={2} sectionColor="#94a3b8" />

      {/* 1. GIÁ ĐỠ ỐNG TRỤ (5) */}
      <group>
        <mesh position={[0, -1.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.16, 1.5]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[-0.78, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 5.7, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-0.42, -0.4, 0]} castShadow>
          <boxGeometry args={[0.7, 0.08, 0.14]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.42, 2.5, 0]} castShadow>
          <boxGeometry args={[0.7, 0.08, 0.14]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      </group>

      {/* 2. LOA NHỎ SÁT ĐÁY ỐNG (4) */}
      <group>
        <mesh position={[0, -1.78, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.48, 0.24, 28]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh ref={speakerConeRef} position={[0, -1.78, 0]}>
          <cylinderGeometry args={[0.32, 0.18, 0.12, 24]} />
          <meshStandardMaterial
            color={isPowerOn ? '#a855f7' : '#334155'}
            emissive={isPowerOn ? '#7e22ce' : '#000000'}
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* 3. ỐNG TRỤ THỦY TINH HỮU CƠ TRONG SUỐT (1) */}
      <group position={[0, tubeBottomY + TUBE_VISUAL_H / 2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.34, TUBE_VISUAL_H, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.22}
            roughness={0.08}
            metalness={0.1}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, TUBE_VISUAL_H / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.34, 0.025, 12, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -TUBE_VISUAL_H / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.34, 0.025, 12, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>

        {Array.from({ length: 14 }).map((_, i) => {
          const cm = i * 5;
          if (cm > TUBE_MAX_CM) return null;
          const yLocal = -TUBE_VISUAL_H / 2 + (cm / TUBE_MAX_CM) * TUBE_VISUAL_H;
          const isTen = cm % 10 === 0;
          return (
            <mesh key={cm} position={[0.345, yLocal, 0]}>
              <boxGeometry args={[0.02, 0.015, isTen ? 0.14 : 0.07]} />
              <meshBasicMaterial color={isTen ? '#0f172a' : '#64748b'} />
            </mesh>
          );
        })}
      </group>

      {/* 4. PÍT-TÔNG & TAY CẦM DÂY KÉO TƯƠNG TÁC TRỰC TIẾP (2) */}
      <group>
        {/* Pít-tông kéo trực tiếp */}
        <group
          position={[0, pistonY, 0]}
          onPointerDown={handlePistonDown}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPart('piston');
          }}
          onPointerOut={() => setHoveredPart(null)}
        >
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.31, 0.31, 0.28, 28]} />
            <meshStandardMaterial
              color={hoveredPart === 'piston' ? '#6366f1' : '#334155'}
              emissive={hoveredPart === 'piston' ? '#4f46e5' : '#000000'}
              emissiveIntensity={0.4}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.328, 0.328, 0.045, 28]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.7} />
          </mesh>
        </group>

        {/* Ròng rọc đỉnh ống */}
        <mesh position={[0.16, pulleyY, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.08, 24]} />
          <meshStandardMaterial color="#ef4444" roughness={0.35} />
        </mesh>

        {/* Dây kéo trong ống */}
        <mesh position={[0, pistonY + 0.28 + ropeInsideLen / 2 - 0.14, 0]}>
          <cylinderGeometry args={[0.015, 0.015, ropeInsideLen, 8]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Dây kéo ngoài ống */}
        <mesh position={[0.32, pulleyY - ropeOutsideLen / 2, 0]}>
          <cylinderGeometry args={[0.015, 0.015, ropeOutsideLen, 8]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Tay cầm kéo dây kiểu PhET */}
        <group
          position={[0.32, handleY, 0]}
          onPointerDown={handleRopeDown}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPart('handle');
          }}
          onPointerOut={() => setHoveredPart(null)}
        >
          <mesh castShadow>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial
              color={hoveredPart === 'handle' ? '#fbbf24' : '#f59e0b'}
              emissive={hoveredPart === 'handle' ? '#f59e0b' : '#b45309'}
              emissiveIntensity={hoveredPart === 'handle' ? 0.9 : 0.25}
              metalness={0.3}
              roughness={0.3}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.02, 12, 24]} />
            <meshBasicMaterial color="#fef08a" transparent opacity={hoveredPart === 'handle' ? 0.95 : 0.45} />
          </mesh>
        </group>
      </group>

      {/* 5. SÓNG DỪNG TRỰC QUAN TRONG CỘT KHÍ */}
      {(
        <group visible={isPowerOn}>
          <primitive ref={waveRef} object={waveLine} />
          <primitive ref={env1Ref} object={env1Line} />
          <primitive ref={env2Ref} object={env2Line} />
        </group>
      )}

      {/* 6. MÁY PHÁT TẦN SỐ TƯƠNG TÁC TRỰC TIẾP (3) */}
      <group position={[-2.9, -1.5, 0.4]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.0, 1.0, 1.2]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.35} />
        </mesh>

        {/* Màn hình LED hiển thị số Hz thật */}
        <mesh position={[-0.35, 0.16, 0.61]}>
          <planeGeometry args={[0.96, 0.38]} />
          <meshBasicMaterial ref={ledMaterial} map={ledTexture} />
        </mesh>

        {/* Nút nguồn BẬT/TẮT bấm trực tiếp */}
        <mesh
          position={[-0.58, -0.24, 0.64]}
          rotation={[Math.PI / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            if(e.delta<5)onTogglePower();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPart('power');
          }}
          onPointerOut={() => setHoveredPart(null)}
        >
          <cylinderGeometry args={[0.12, 0.12, 0.09, 24]} />
          <meshStandardMaterial
            color={isPowerOn ? '#22c55e' : '#ef4444'}
            emissive={isPowerOn ? '#16a34a' : '#dc2626'}
            emissiveIntensity={hoveredPart === 'power' ? 1.8 : 0.9}
          />
        </mesh>

        {/* Núm xoay đổi tần số bấm trực tiếp */}
        <group
          position={[0.55, 0.14, 0.65]}
          rotation={[0, 0, -knobAngle]}
          onClick={(e) => {
            e.stopPropagation();
            if(e.delta<5)onCycleFreq();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPart('knob');
          }}
          onPointerOut={() => setHoveredPart(null)}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.17, 0.12, 24]} />
            <meshStandardMaterial
              color={hoveredPart === 'knob' ? '#38bdf8' : '#0284c7'}
              emissive={hoveredPart === 'knob' ? '#0ea5e9' : '#000000'}
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.11, 0.065]}>
            <boxGeometry args={[0.03, 0.09, 0.02]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Dây nối sang loa */}
        <mesh position={[1.45, -0.35, -0.2]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 1.9, 10]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.98, 0]} opacity={0.45} scale={16} blur={2} far={6} />
    </group>
  );
}


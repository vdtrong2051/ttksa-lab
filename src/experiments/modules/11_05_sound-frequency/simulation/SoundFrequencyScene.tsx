import {useEffect,useMemo,useRef} from 'react'
import * as THREE from 'three'
import {useFrame} from '@react-three/fiber'
import {Environment,ContactShadows,Grid} from '@react-three/drei'
import type {ForkOption} from '../model/constants'
import type {SignalSession} from '../controller/signalSession'
import {drawOscilloscopeScreen} from './OscilloscopeRenderer'

export default function SoundLabScene({
  signal,
  onStrike,
  fork,
  distanceCm,
}: {
  signal: SignalSession;
  onStrike: () => void;
  fork: ForkOption;
  distanceCm: number;
}) {
  const screenMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const leftProngRef = useRef<THREE.Mesh>(null);
  const rightProngRef = useRef<THREE.Mesh>(null);
  const malletRef = useRef<THREE.Group>(null);
  const waveRing1Ref = useRef<THREE.Mesh>(null);
  const waveRing2Ref = useRef<THREE.Mesh>(null);
  const waveRing3Ref = useRef<THREE.Mesh>(null);

  const { screenCanvas, screenTexture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 280;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    return { screenCanvas: canvas, screenTexture: texture };
  }, []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  const micPosX = -3.4 + (distanceCm / 20) * 2.2;

  const previousRevision = useRef(-1);
  useFrame(() => {
    const anim=signal.strikeAnim;
    if(malletRef.current) malletRef.current.rotation.z=-0.24-Math.sin(anim*Math.PI)*0.58;
    const vib=Math.sin(performance.now()*0.09)*0.08*signal.energy;
    if(leftProngRef.current)leftProngRef.current.rotation.z=vib;
    if(rightProngRef.current)rightProngRef.current.rotation.z=-vib;
    const rings=[waveRing1Ref.current,waveRing2Ref.current,waveRing3Ref.current];
    rings.forEach((ring,idx)=>{if(!ring)return;const phase=(signal.elapsed*1.4+idx/3)%1;ring.position.x=-3.4+phase*(micPosX+3.4+0.6);const scale=0.25+phase*1.25;ring.scale.set(scale,scale,1);(ring.material as THREE.MeshBasicMaterial).opacity=signal.energy>0.03?(1-phase)*0.55*signal.energy:0;});
    if(previousRevision.current!==signal.revision){
      const ctx=screenCanvas.getContext('2d');
      const map = screenMaterialRef.current?.map;
      if(ctx && map){
        drawOscilloscopeScreen(ctx,screenCanvas.width,screenCanvas.height,signal);
        map.needsUpdate=true;
        previousRevision.current=signal.revision;
      }
    }
  });

  const cable1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(micPosX, 0.8, -0.1),
      new THREE.Vector3(micPosX + 0.4, 0.2, 0.8),
      new THREE.Vector3(-0.3, -1.0, 1.0),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.035, 8, false);
  }, [micPosX]);

  const cable2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, -1.0, 0.9),
      new THREE.Vector3(1.5, -1.25, 1.3),
      new THREE.Vector3(2.8, -0.7, 0.95),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.04, 8, false);
  }, []);

  useEffect(() => {
    return () => { cable1.dispose(); };
  }, [cable1]);
  useEffect(() => () => { cable2.dispose(); }, [cable2]);

  return (
    <group position={[0, -0.35, 0]}>
      <directionalLight position={[6, 12, 8]} intensity={1.7} castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-8, 6, -6]} intensity={0.6} color="#bae6fd" />
      <ambientLight intensity={0.55} />
      <Environment preset="studio" />

      <mesh position={[0, -1.65, 0]} receiveShadow>
        <boxGeometry args={[14, 0.3, 6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <Grid position={[0, -1.49, 0]} args={[14, 6]} cellSize={0.5} cellThickness={0.7} cellColor="#cbd5e1" sectionSize={2} sectionColor="#94a3b8" />

      {/* 1. GIÁ ĐỠ & ÂM THOA */}
      <group position={[-3.6, -1.5, 0]} onClick={(event)=>{if(event.delta>5)return;event.stopPropagation();onStrike()}}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.24, 1.4]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 0.5, 24]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
        </mesh>

        <group position={[0, 0.75, 0]}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.6, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.72, 0.14, 0.16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
          </mesh>
          <mesh ref={leftProngRef} position={[-0.3, 0.55 + fork.prongHeight / 2, 0]} castShadow>
            <boxGeometry args={[0.11, fork.prongHeight, 0.16]} />
            <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
          </mesh>
          <mesh ref={rightProngRef} position={[0.3, 0.55 + fork.prongHeight / 2, 0]} castShadow>
            <boxGeometry args={[0.11, fork.prongHeight, 0.16]} />
            <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>

        <group ref={malletRef} position={[-1.4, 1.3, 0.35]} rotation={[0, 0, -0.24]}>
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 1.5, 16]} />
            <meshStandardMaterial color="#d97706" roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.55, 0]} castShadow>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} />
          </mesh>
        </group>
      </group>

      {/* VÒNG SÓNG ÂM */}
      <mesh ref={waveRing1Ref} position={[-3.2, 0.7, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.42, 0.5, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={waveRing2Ref} position={[-3.2, 0.7, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.42, 0.5, 32]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={waveRing3Ref} position={[-3.2, 0.7, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.42, 0.5, 32]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      {/* 2. MICRO */}
      <group position={[micPosX, -1.5, 0]}>
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.2, 0.9]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.3, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 2.4, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.2, 2.2, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.08, 0.55, 20]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[-0.5, 2.2, 0]} castShadow>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* 3. BỘ KHUẾCH ĐẠI */}
      <group position={[0.0, -1.22, 0.9]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.55, 0.75]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.75, 0.02, 0.6]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[0.25, 0.3, 0.18]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={2} />
        </mesh>
      </group>

      <mesh geometry={cable1} castShadow>
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>
      <mesh geometry={cable2} castShadow>
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>

      {/* 4. DAO ĐỘNG KÍ ĐIỆN TỬ */}
      <group position={[3.2, -0.35, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.6, 2.3, 1.5]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.35} />
        </mesh>
        <mesh position={[1.05, 0.05, 0.76]}>
          <boxGeometry args={[1.25, 1.9, 0.04]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.4} />
        </mesh>
        {[
          [0.75, 0.55],
          [1.35, 0.55],
          [0.75, -0.05],
          [1.35, -0.05],
          [1.05, -0.6],
        ].map(([nx, ny], i) => (
          <mesh key={i} position={[nx, ny, 0.85]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.15, 0.16, 20]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
          </mesh>
        ))}

        <mesh position={[-0.55, 0.1, 0.77]}>
          <planeGeometry args={[1.95, 1.45]} />
          <meshBasicMaterial ref={screenMaterialRef} map={screenTexture} />
        </mesh>
        <mesh position={[-0.55, 0.1, 0.755]}>
          <boxGeometry args={[2.1, 1.6, 0.02]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.48, 0]} opacity={0.4} scale={18} blur={2} far={6} />
    </group>
  );
}


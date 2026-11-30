import {Component,Suspense,useEffect,useMemo,useRef} from 'react'
import type {RefObject,ReactNode} from 'react'
import * as THREE from 'three'
import {useFrame} from '@react-three/fiber'
import {ContactShadows,Grid,Environment} from '@react-three/drei'
import type {SimConfig,PhysicsMetrics,Profile} from '../model/types'
import {advanceVisualPhase,sampleProfile} from '../model/physics'
import {draw2DWaveDiagram} from './WaveDiagram'
class EnvironmentFallback extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false};static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?null:this.props.children}
}
const SEGMENTS = 120;
const VISUAL_LEN = 7.6; // Chiều dài hiển thị 3D (-3.8 .. +3.8)
const PARTICLE_COUNT = 180;

export default function StandingWave3DScene({
  cfg,
  metrics,
  phaseRef, profile, active, canvas2DRef,
}: {
  cfg: SimConfig;
  metrics: PhysicsMetrics;
  phaseRef: RefObject<number>;
  profile: Profile; active: boolean; canvas2DRef: RefObject<HTMLCanvasElement|null>;
}) {
  const isPipe = cfg.system === 'open-open' || cfg.system === 'closed-open';

  // 1. Dây dao động dạng Ribbon Mesh dày (không lỗi TypeScript, siêu mượt 60FPS)
  const ribbonGeom = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const indices: number[] = [];
    for (let i = 0; i < SEGMENTS; i++) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setIndex(indices);
    return geom;
  }, []);

  // 2. Hai đường bao bụng sóng (THREE.Line dùng primitive an toàn 100%)
  const { upperLine, lowerLine, upperGeom, lowerGeom, mat } = useMemo(() => {
    const uGeom = new THREE.BufferGeometry();
    const lGeom = new THREE.BufferGeometry();
    uGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 3), 3));
    lGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 3), 3));
    const mat = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.45 });
    return {
      mat, upperGeom: uGeom,
      lowerGeom: lGeom,
      upperLine: new THREE.Line(uGeom, mat),
      lowerLine: new THREE.Line(lGeom, mat),
    };
  }, []);

  useEffect(() => {
    return () => {
      ribbonGeom.dispose();
      upperGeom.dispose();
      lowerGeom.dispose();
      mat.dispose();
    };
  }, [ribbonGeom, upperGeom, lowerGeom, mat]);

  // 3. Phân tử khí 3D bên trong ống sáo (InstancedMesh)
  const ribbonRef=useRef<THREE.Mesh>(null);
  const upperRef=useRef<THREE.Line>(null);
  const lowerRef=useRef<THREE.Line>(null);
  const airInstRef = useRef<THREE.InstancedMesh>(null);
  const freeRingRef = useRef<THREE.Mesh>(null);
  const vibratorRodRef = useRef<THREE.Mesh>(null);

  // Tọa độ cân bằng cố định của 180 phân tử khí bên trong lòng ống
  const airBaseData = useMemo(() => {
    const arr: { u: number; ry: number; rz: number }[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = (i + 0.5) / PARTICLE_COUNT;
      // Dùng công thức giả ngẫu nhiên ổn định để không bị giật
      const angle = i * 2.39996;
      const radius = 0.12 + ((i * 37) % 100) / 100 * 0.46;
      arr.push({
        u,
        ry: Math.sin(angle) * radius,
        rz: Math.cos(angle) * radius,
      });
    }
    return arr;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const lastProfile=useRef<Profile|null>(null);
  const lastFrame=useRef<{phase:number;cfg:SimConfig;canvas:HTMLCanvasElement|null}|null>(null);
  useFrame((_,delta)=>{
    if(!active)return;
    phaseRef.current=advanceVisualPhase(phaseRef.current,delta,cfg.isPlaying,cfg.slowMo);
    const phase=phaseRef.current, canvas=canvas2DRef.current;
    if(lastFrame.current?.phase===phase&&lastFrame.current.cfg===cfg&&lastFrame.current.canvas===canvas&&lastProfile.current===profile)return;
    const changed=lastProfile.current!==profile;
    const maxAmp=isPipe?0.52:0.92, halfThick=isPipe?0.025:0.038;
    const ribbon=ribbonRef.current,upper=upperRef.current,lower=lowerRef.current;
    if(!ribbon||!upper||!lower)return;
    const pos=ribbon.geometry.attributes.position as THREE.BufferAttribute,up=upper.geometry.attributes.position as THREE.BufferAttribute,lo=lower.geometry.attributes.position as THREE.BufferAttribute;
    for(let i=0;i<=SEGMENTS;i++){
      const u=i/SEGMENTS,x=-VISUAL_LEN/2+u*VISUAL_LEN,y=sampleProfile(profile,u,phase)*maxAmp;
      pos.setXYZ(i*2,x,y+halfThick,0);pos.setXYZ(i*2+1,x,y-halfThick,0);
      if(changed){const env=profile.amplitude[i*2]*maxAmp;up.setXYZ(i,x,env,0);lo.setXYZ(i,x,-env,0)}
    }
    pos.needsUpdate=true;
    if(changed){up.needsUpdate=true;lo.needsUpdate=true;upper.geometry.computeBoundingSphere();lower.geometry.computeBoundingSphere()}
    if(freeRingRef.current&&cfg.system==='fixed-free')freeRingRef.current.position.y=sampleProfile(profile,1,phase)*maxAmp;
    if(vibratorRodRef.current&&!isPipe)vibratorRodRef.current.position.y=0.75+0.06*Math.cos(phase);
    if(isPipe&&airInstRef.current){for(let i=0;i<PARTICLE_COUNT;i++){const p=airBaseData[i],baseX=-VISUAL_LEN/2+p.u*VISUAL_LEN;const dx=sampleProfile(profile,p.u,phase)*0.42;dummy.position.set(baseX+dx,p.ry,p.rz);const sc=0.75+0.45*Math.abs(profile.amplitude[Math.round(p.u*240)]);dummy.scale.set(sc,sc,sc);dummy.updateMatrix();airInstRef.current.setMatrixAt(i,dummy.matrix)}airInstRef.current.instanceMatrix.needsUpdate=true}
    if(canvas){const ctx=canvas.getContext('2d');if(ctx)draw2DWaveDiagram(ctx,canvas.width,canvas.height,cfg,metrics,profile,phase)}
    lastProfile.current=profile;lastFrame.current={phase,cfg,canvas};
  });
  
  return (
    <group position={[0, -0.15, 0]}>
      <directionalLight position={[6, 10, 8]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[0, 3, 4]} color="#38bdf8" intensity={0.8} />
      <ambientLight intensity={0.5} />
      <EnvironmentFallback><Suspense fallback={null}><Environment preset="night" /></Suspense></EnvironmentFallback>

      {/* BÀN THÍ NGHIỆM */}
      <mesh position={[0, -1.75, 0]} receiveShadow>
        <boxGeometry args={[16, 0.3, 6]} />
        <meshStandardMaterial color="#0f172a" roughness={0.85} />
      </mesh>
      <Grid position={[0, -1.59, 0]} args={[16, 6]} cellSize={0.5} cellThickness={0.7} cellColor="#1e293b" sectionSize={2} sectionColor="#334155" />

      {/* THƯỚC CHIA CHIỀU DÀI L PHÍA DƯỚI */}
      <mesh position={[0, -1.35, 0]}>
        <boxGeometry args={[VISUAL_LEN + 0.4, 0.14, 0.35]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* ============ CHẾ ĐỘ DÂY (FIXED-FIXED & FIXED-FREE) ============ */}
      {!isPipe && (
        <group>
          {/* Máy phát tần số & cần rung (Đầu trái x = -3.8) */}
          <group position={[-VISUAL_LEN / 2 - 0.55, -0.75, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.0, 1.5, 1.0]} />
              <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0.2, 0.4, 0.51]}>
              <boxGeometry args={[0.45, 0.28, 0.02]} />
              <meshStandardMaterial color="#0f172a" emissive="#0ea5e9" emissiveIntensity={0.8} />
            </mesh>
            {/* Cần rung kim loại */}
            <mesh ref={vibratorRodRef} position={[0.52, 0.75, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.45, 16]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>

          {/* Đầu phải: Ròng rọc + Quả nặng (2 đầu cố định) HOẶC Vòng trượt (1 đầu tự do) */}
          {cfg.system === 'fixed-fixed' ? (
            <group position={[VISUAL_LEN / 2 + 0.25, 0, 0]}>
              {/* Trụ đỡ ròng rọc */}
              <mesh position={[0, -0.82, 0]} castShadow>
                <boxGeometry args={[0.22, 1.5, 0.4]} />
                <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
              </mesh>
              {/* Bánh xe ròng rọc */}
              <mesh position={[-0.1, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
              </mesh>
              {/* Đoạn dây treo xuống quả nặng */}
              <mesh position={[0.12, -0.5, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 1.0, 10]} />
                <meshStandardMaterial color="#cbd5e1" />
              </mesh>
              {/* Quả nặng tạo sức căng dây */}
              <mesh position={[0.12, -1.05, 0]} castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.45, 24]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.25} />
              </mesh>
            </group>
          ) : (
            <group position={[VISUAL_LEN / 2, 0, 0]}>
              {/* Thanh trượt đứng không ma sát */}
              <mesh position={[0, -0.15, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.045, 2.9, 16]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.1} />
              </mesh>
              {/* Đế trụ */}
              <mesh position={[0, -1.52, 0]} castShadow>
                <boxGeometry args={[0.6, 0.18, 0.6]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
              {/* Vòng kim loại trượt tự do lên xuống theo bụng sóng */}
              <mesh ref={freeRingRef} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <torusGeometry args={[0.14, 0.045, 16, 28]} />
                <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ CHẾ ĐỘ ỐNG SÁO / ỐNG KHÍ ============ */}
      {isPipe && (
        <group>
          {/* Vỏ ống cộng hưởng thủy tinh / acrylic trong suốt */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.72, 0.72, VISUAL_LEN, 36, 1, true]} />
            <meshPhysicalMaterial
              color={cfg.system === 'open-open' ? '#99f6e4' : '#fde68a'}
              transparent
              opacity={0.22}
              roughness={0.1}
              metalness={0.1}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* Vành miệng ống 2 đầu */}
          <mesh position={[-VISUAL_LEN / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.72, 0.045, 14, 36]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[VISUAL_LEN / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.72, 0.045, 14, 36]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* Nắp bịt kín đầu trái cho ống 1 đầu kín */}
          {cfg.system === 'closed-open' && (
            <mesh position={[-VISUAL_LEN / 2 - 0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.75, 0.75, 0.14, 32]} />
              <meshStandardMaterial color="#f43f5e" metalness={0.5} roughness={0.35} />
            </mesh>
          )}

          {/* Hai giá đỡ ống trên mặt bàn */}
          <mesh position={[-2.2, -1.15, 0]} castShadow>
            <boxGeometry args={[0.3, 0.9, 0.45]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[2.2, -1.15, 0]} castShadow>
            <boxGeometry args={[0.3, 0.9, 0.45]} />
            <meshStandardMaterial color="#334155" />
          </mesh>

          {/* 180 phân tử khí dao động dọc trong lòng ống */}
          <instancedMesh frustumCulled={false} ref={airInstRef} args={[undefined, undefined, PARTICLE_COUNT]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
          </instancedMesh>
        </group>
      )}

      {/* ============ SÓNG DAO ĐỘNG CHÍNH & ĐƯỜNG BAO ============ */}
      <mesh ref={ribbonRef} geometry={ribbonGeom} frustumCulled={false}>
        <meshBasicMaterial
          color={metrics.isResonant ? '#2dd4bf' : '#94a3b8'}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group visible={cfg.showEnvelope && metrics.isResonant}>
        <primitive ref={upperRef} object={upperLine} />
        <primitive ref={lowerRef} object={lowerLine} />
      </group>

      {/* ============ ĐÁNH DẤU NÚT SÓNG (ĐỎ) & BỤNG SÓNG (VÀNG) ============ */}
      {cfg.showMarkers && metrics.isResonant && (
        <group>
          {/* Các Nút sóng (đứng yên) */}
          {metrics.nodePositions.map((u, idx) => {
            const x = -VISUAL_LEN / 2 + u * VISUAL_LEN;
            return (
              <group key={`n-${idx}`} position={[x, 0, 0]}>
                <mesh>
                  <sphereGeometry args={[0.11, 20, 20]} />
                  <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={1.6} />
                </mesh>
                {isPipe && (
                  <mesh rotation={[0, Math.PI / 2, 0]}>
                    <ringGeometry args={[0.64, 0.7, 28]} />
                    <meshBasicMaterial color="#f43f5e" transparent opacity={0.55} side={THREE.DoubleSide} />
                  </mesh>
                )}
              </group>
            );
          })}

          {/* Các Bụng sóng (biên độ cực đại) */}
          {metrics.antiPositions.map((u, idx) => {
            const x = -VISUAL_LEN / 2 + u * VISUAL_LEN;
            const maxAmpStatic=(isPipe?0.52:0.92)*profile.amplitude[Math.round(u*240)];
            return (
              <group key={`a-${idx}`} position={[x, 0, 0]}>
                <mesh position={[0, maxAmpStatic, 0]}>
                  <sphereGeometry args={[0.075, 16, 16]} />
                  <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.5} />
                </mesh>
                <mesh position={[0, -maxAmpStatic, 0]}>
                  <sphereGeometry args={[0.075, 16, 16]} />
                  <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.5} />
                </mesh>
                {/* Thanh dọc mảnh chỉ biên độ bụng */}
                <mesh>
                  <cylinderGeometry args={[0.012, 0.012, maxAmpStatic * 2, 8]} />
                  <meshBasicMaterial color="#fbbf24" transparent opacity={0.4} />
                </mesh>
              </group>
            );
          })}
        </group>
      )}

      <ContactShadows key={cfg.system} frames={1} position={[0, -1.58, 0]} opacity={0.55} scale={18} blur={2} far={6} />
    </group>
  );
}


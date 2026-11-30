import { useState, useRef, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { ContactShadows, Grid } from '@react-three/drei'
import { wavelengthToRGB, rgbToHex } from '../model/physics'
import type { OpticalProfile } from '../model/physics'
import type { YoungConfig } from '../model/types'
import { drawScreen } from './OpticalScreen'

export default function YoungInterferenceScene({cfg,profile,onTogglePower}: {
  cfg: YoungConfig; profile: OpticalProfile; onTogglePower:()=>void
}) {
  const screenMaterial=useRef<THREE.MeshBasicMaterial>(null)
  const [hoveredPower,setHoveredPower]=useState(false)
  const invalidate=useThree(s=>s.invalidate)
  useEffect(()=>{
    document.body.style.cursor=hoveredPower?'pointer':'auto'
    return ()=>{document.body.style.cursor='auto'}
  },[hoveredPower])
  useEffect(()=>{
    const material=screenMaterial.current
    if(!material)return
    const canvas=document.createElement('canvas')
    drawScreen(canvas,profile)
    // Downsample to a GPU-safe maximum texture width if necessary.
    const textureCanvas=document.createElement('canvas')
    textureCanvas.width=Math.min(2048,canvas.width)
    textureCanvas.height=canvas.height
    textureCanvas.getContext('2d')?.drawImage(canvas,0,0,textureCanvas.width,textureCanvas.height)
    const texture=new THREE.CanvasTexture(textureCanvas)
    texture.colorSpace=THREE.SRGBColorSpace
    texture.minFilter=THREE.LinearFilter
    material.map=texture
    material.needsUpdate=true
    invalidate()
    return ()=>{material.map=null;texture.dispose()}
  },[profile,invalidate])
  const beamColorHex = useMemo(() => {
    if (cfg.mode === 'white') return '#fff7ed';
    if (cfg.mode === 'single') return rgbToHex(wavelengthToRGB(cfg.lambda1));
    const c1 = wavelengthToRGB(cfg.lambda1);
    const c2 = wavelengthToRGB(cfg.lambda2);
    const c3 = cfg.mode === 'triple' ? wavelengthToRGB(cfg.lambda3) : [0, 0, 0];
    const maxV = Math.max(1, c1[0] + c2[0] + c3[0], c1[1] + c2[1] + c3[1], c1[2] + c2[2] + c3[2]);
    return rgbToHex([
      (c1[0] + c2[0] + c3[0]) / maxV,
      (c1[1] + c2[1] + c3[1]) / maxV,
      (c1[2] + c2[2] + c3[2]) / maxV,
    ]);
  }, [cfg.mode, cfg.lambda1, cfg.lambda2, cfg.lambda3]);


  const slitX = -1.6;
  const screenX = slitX + 1.4 + ((cfg.D - 0.5) / 2.5) * 4.2;
  const beamLen = screenX - slitX;
  const slitVisualGap = 0.08 + ((cfg.a - 0.1) / 1.9) * 0.22;

  return (
    <group position={[0, -0.5, 0]}>
      <directionalLight position={[6, 10, 8]} intensity={1.3} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight
        position={[slitX + 0.5, 1.3, 0]}
        color={beamColorHex}
        intensity={cfg.isPowerOn ? 1.2 : 0}
        distance={5}
      />
      <ambientLight intensity={0.45} />


      {/* MẶT BÀN PHÒNG THÍ NGHIỆM TỐI */}
      <mesh position={[0, -1.5, 0]} receiveShadow>
        <boxGeometry args={[18, 0.3, 7]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>
      <Grid
        position={[0, -1.34, 0]}
        args={[18, 7]}
        cellSize={0.5}
        cellThickness={0.7}
        cellColor="#1e293b"
        sectionSize={2}
        sectionColor="#334155"
      />

      {/* THANH RAY QUANG HỌC CÓ THƯỚC CHIA */}
      <group position={[0.4, -1.05, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[11.2, 0.22, 0.45]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[-5.2, -0.18, 0]} castShadow>
          <boxGeometry args={[0.45, 0.26, 1.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>
        <mesh position={[5.2, -0.18, 0]} castShadow>
          <boxGeometry args={[0.45, 0.26, 1.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>
      </group>

      {/* 1. NGUỒN ĐIỆN K (Bên trái cùng - Có thể kích chuột để bật/tắt nguồn) */}
      <group position={[-6.0, -0.85, 0.2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.0, 1.1]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.05, 0.56]}>
          <boxGeometry args={[1.3, 0.78, 0.02]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Nút bấm công tắc nguồn (kích chuột để bật/tắt) */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta < 5) onTogglePower();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPower(true);
          }}
          onPointerOut={() => setHoveredPower(false)}
        >
          {/* Núm xoay/nhấn nguồn */}
          <mesh
            position={[0.3, 0, cfg.isPowerOn ? 0.6 : 0.64]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.16, 0.16, 0.12, 24]} />
            <meshStandardMaterial
              color={cfg.isPowerOn ? '#22c55e' : '#ef4444'}
              emissive={hoveredPower ? (cfg.isPowerOn ? '#22c55e' : '#ef4444') : '#000000'}
              emissiveIntensity={hoveredPower ? 0.6 : 0}
              roughness={0.3}
            />
          </mesh>

          {/* Đèn LED báo trạng thái nguồn */}
          <mesh position={[-0.35, 0.2, 0.59]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial
              color={cfg.isPowerOn ? '#22c55e' : '#991b1b'}
              emissive={cfg.isPowerOn ? '#22c55e' : '#7f1d1d'}
              emissiveIntensity={cfg.isPowerOn ? 2.8 : 0.3}
            />
          </mesh>
        </group>
      </group>

      {/* 2. NGUỒN PHÁT ÁNH SÁNG S (Có thể kích trực tiếp lên thân đèn để bật/tắt) */}
      <group position={[-4.0, 0.45, 0]}>
        <mesh position={[0, -1.2, 0]} castShadow>
          <boxGeometry args={[0.6, 0.55, 0.65]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.55, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 1.0, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Thân nguồn sáng + công tắc trên đỉnh */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta < 5) onTogglePower();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPower(true);
          }}
          onPointerOut={() => setHoveredPower(false)}
        >
          <mesh castShadow>
            <boxGeometry args={[1.6, 0.65, 0.65]} />
            <meshStandardMaterial
              color={cfg.mode === 'white' ? '#475569' : '#e2e8f0'}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          {/* Nút công tắc bấm trên đỉnh nguồn sáng */}
          <mesh position={[-0.35, cfg.isPowerOn ? 0.35 : 0.39, 0]}>
            <cylinderGeometry args={[0.1, 0.11, 0.1, 16]} />
            <meshStandardMaterial
              color={cfg.isPowerOn ? '#22c55e' : '#ef4444'}
              emissive={cfg.isPowerOn ? '#22c55e' : '#ef4444'}
              emissiveIntensity={cfg.isPowerOn ? 1.4 : 0.25}
            />
          </mesh>
        </group>

        {/* Đầu phát sáng phát quang */}
        <mesh position={[0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.18, 0.1, 20]} />
          <meshStandardMaterial
            color={cfg.isPowerOn ? beamColorHex : '#1e293b'}
            emissive={cfg.isPowerOn ? beamColorHex : '#000000'}
            emissiveIntensity={cfg.isPowerOn ? 3 : 0}
          />
        </mesh>
      </group>

      {/* CHÙM TIA SƠ CẤP TỪ S -> MÀN CHẮN P (Chỉ hiện khi bật nguồn) */}
      {cfg.isPowerOn && (
        <mesh position={[-2.4, 0.45, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.13, 0.11, 1.6, 16, 1, true]} />
          <meshBasicMaterial color={beamColorHex} transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* 3. MÀN CHẮN P CHỨA HAI KHE HẸP F1, F2 */}
      <group position={[slitX, 0.45, 0]}>
        <mesh position={[0, -1.2, 0]} castShadow>
          <boxGeometry args={[0.45, 0.55, 0.65]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.65, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.75, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Tấm chắn đen */}
        <mesh castShadow>
          <boxGeometry args={[0.08, 1.35, 1.1]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.5} />
        </mesh>
        {/* Hai khe sáng F1, F2 */}
        <mesh position={[0.045, 0, -slitVisualGap / 2]}>
          <boxGeometry args={[0.02, 0.85, 0.022]} />
          <meshStandardMaterial
            color={cfg.isPowerOn ? beamColorHex : '#020617'}
            emissive={cfg.isPowerOn ? beamColorHex : '#000000'}
            emissiveIntensity={cfg.isPowerOn ? 3 : 0}
          />
        </mesh>
        <mesh position={[0.045, 0, slitVisualGap / 2]}>
          <boxGeometry args={[0.02, 0.85, 0.022]} />
          <meshStandardMaterial
            color={cfg.isPowerOn ? beamColorHex : '#020617'}
            emissive={cfg.isPowerOn ? beamColorHex : '#000000'}
            emissiveIntensity={cfg.isPowerOn ? 3 : 0}
          />
        </mesh>
      </group>

      {/* VÙNG HAI CHÙM SÁNG GIAO NHAU (Chỉ hiện khi bật nguồn) */}
      {cfg.isPowerOn && (
        <group position={[slitX, 0.45, 0]}>
          <mesh position={[beamLen / 2, 0, -slitVisualGap / 2]} rotation={[0, 0, -Math.PI / 2]}>
            <cylinderGeometry args={[0.92, 0.05, beamLen, 20, 1, true]} />
            <meshBasicMaterial
              color={beamColorHex}
              transparent
              opacity={0.2}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[beamLen / 2, 0, slitVisualGap / 2]} rotation={[0, 0, -Math.PI / 2]}>
            <cylinderGeometry args={[0.92, 0.05, beamLen, 20, 1, true]} />
            <meshBasicMaterial
              color={beamColorHex}
              transparent
              opacity={0.2}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* 4. MÀN QUAN SÁT E */}
      <group position={[screenX, 0.45, 0]}>
        <mesh position={[0, -1.2, 0]} castShadow>
          <boxGeometry args={[0.5, 0.55, 0.7]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.75, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.6, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.95, 2.75]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[-0.08, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[2.55, 1.75]} />
          <meshBasicMaterial ref={screenMaterial} color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      <ContactShadows frames={1} key={cfg.D} position={[0, -1.33, 0]} opacity={0.65} scale={20} blur={2.2} far={6} />
    </group>
  );
}

// ==========================================
// COMPONENT CHÍNH: PHÒNG THÍ NGHIỆM YOUNG
// ==========================================

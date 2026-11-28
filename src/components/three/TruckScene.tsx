"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const C = {
  body: "#fbf8f3",
  orange: "#ff7a2f",
  amber: "#ffb340",
  navy: "#0f2557",
  dark: "#151a28",
  glass: "#2b4fa8",
  rim: "#d7dbe5",
  cardboard: "#c99a62",
  tape: "#eccb8a",
};

function Wheel({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  // spin around the axle so the wheel rolls forward (+x)
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y -= d * 6; });
  return (
    <group position={position}>
      <group ref={ref} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.32, 28]} />
          <meshStandardMaterial color={C.dark} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.02, 20]} />
          <meshStandardMaterial color={C.rim} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.17, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.02, 20]} />
          <meshStandardMaterial color={C.rim} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* hub bolts so the spin is visible */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.13, 0.185, Math.sin((i / 5) * Math.PI * 2) * 0.13]}>
            <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
            <meshStandardMaterial color={C.navy} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Truck() {
  const body = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (body.current) body.current.position.y = Math.sin(clock.elapsedTime * 9) * 0.012;
  });
  const side = (z: number) => (
    <group position={[-0.6, 1.4, z]}>
      {/* side logo panel */}
      <RoundedBox args={[1.5, 0.62, 0.02]} radius={0.01} position={[0, 0.25, 0]}>
        <meshStandardMaterial color={C.navy} roughness={0.4} />
      </RoundedBox>
      <mesh position={[-0.5, 0.25, z > 0 ? 0.015 : -0.015]}>
        <circleGeometry args={[0.18, 24]} />
        <meshStandardMaterial color={C.orange} side={THREE.DoubleSide} />
      </mesh>
      {[0.12, -0.02].map((y, i) => (
        <mesh key={y} position={[0.15, 0.25 + y, z > 0 ? 0.015 : -0.015]}>
          <planeGeometry args={[i ? 0.55 : 0.8, 0.07]} />
          <meshStandardMaterial color={i ? C.amber : "#ffffff"} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );

  return (
    <group ref={body}>
      {/* chassis */}
      <mesh position={[-0.05, 0.5, 0]} castShadow>
        <boxGeometry args={[4.7, 0.22, 1.35]} />
        <meshStandardMaterial color={C.dark} roughness={0.7} />
      </mesh>
      {/* cargo box */}
      <RoundedBox args={[3.2, 1.95, 1.72]} radius={0.09} smoothness={4} position={[-0.6, 1.6, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={C.body} roughness={0.45} />
      </RoundedBox>
      {/* sunset stripes */}
      <mesh position={[-0.6, 0.86, 0]}>
        <boxGeometry args={[3.22, 0.2, 1.74]} />
        <meshStandardMaterial color={C.orange} roughness={0.4} />
      </mesh>
      <mesh position={[-0.6, 1.02, 0]}>
        <boxGeometry args={[3.22, 0.08, 1.74]} />
        <meshStandardMaterial color={C.amber} roughness={0.4} />
      </mesh>
      {side(0.87)}
      {side(-0.87)}
      {/* rear door lines */}
      <mesh position={[-2.21, 1.6, 0]}>
        <boxGeometry args={[0.02, 1.7, 0.03]} />
        <meshStandardMaterial color="#c9ccd6" />
      </mesh>

      {/* cab */}
      <RoundedBox args={[1.35, 1.5, 1.66]} radius={0.16} smoothness={4} position={[1.72, 1.2, 0]} castShadow>
        <meshStandardMaterial color={C.orange} roughness={0.35} metalness={0.1} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.3, 1.5]} radius={0.1} position={[1.5, 2.05, 0]} castShadow>
        <meshStandardMaterial color={C.navy} roughness={0.4} />
      </RoundedBox>
      {/* windshield */}
      <mesh position={[2.39, 1.48, 0]} rotation={[0, 0, -0.12]}>
        <boxGeometry args={[0.05, 0.62, 1.42]} />
        <meshStandardMaterial color={C.glass} metalness={0.7} roughness={0.08} emissive="#1b3d8f" emissiveIntensity={0.25} />
      </mesh>
      {/* side windows */}
      {[0.835, -0.835].map((z) => (
        <mesh key={z} position={[1.85, 1.48, z]}>
          <boxGeometry args={[0.75, 0.55, 0.02]} />
          <meshStandardMaterial color={C.glass} metalness={0.7} roughness={0.08} emissive="#1b3d8f" emissiveIntensity={0.2} />
        </mesh>
      ))}
      {/* grille + bumper */}
      <mesh position={[2.4, 0.82, 0]}>
        <boxGeometry args={[0.04, 0.35, 1.0]} />
        <meshStandardMaterial color={C.dark} />
      </mesh>
      <RoundedBox args={[0.2, 0.26, 1.7]} radius={0.06} position={[2.43, 0.5, 0]}>
        <meshStandardMaterial color={C.dark} roughness={0.6} />
      </RoundedBox>
      {/* headlights */}
      {[0.6, -0.6].map((z) => (
        <mesh key={z} position={[2.41, 0.86, z]}>
          <boxGeometry args={[0.04, 0.16, 0.26]} />
          <meshStandardMaterial color="#fff6d6" emissive="#ffd27a" emissiveIntensity={2.2} />
        </mesh>
      ))}
      {/* tail lights */}
      {[0.7, -0.7].map((z) => (
        <mesh key={z} position={[-2.22, 0.75, z]}>
          <boxGeometry args={[0.03, 0.14, 0.2]} />
          <meshStandardMaterial color="#ff3b3b" emissive="#ff3b3b" emissiveIntensity={1.5} />
        </mesh>
      ))}
      {/* mirrors */}
      {[0.95, -0.95].map((z) => (
        <mesh key={z} position={[2.2, 1.5, z]}>
          <boxGeometry args={[0.08, 0.28, 0.06]} />
          <meshStandardMaterial color={C.dark} />
        </mesh>
      ))}

      {/* wheels */}
      {[1.75, -0.9, -1.72].flatMap((x) => [0.72, -0.72].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.4, z]} />))}
    </group>
  );
}

function MovingBox({ position, size = 0.5, rot = 0, speed = 1.5 }: { position: [number, number, number]; size?: number; rot?: number; speed?: number }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.2}>
      <group position={position} rotation={[0.2, rot, 0.1]}>
        <RoundedBox args={[size, size * 0.8, size]} radius={0.03} castShadow>
          <meshStandardMaterial color={C.cardboard} roughness={0.9} />
        </RoundedBox>
        <mesh position={[0, size * 0.4 + 0.002, 0]}>
          <boxGeometry args={[size * 0.22, 0.01, size + 0.005]} />
          <meshStandardMaterial color={C.tape} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, size / 2 + 0.003]}>
          <planeGeometry args={[size * 0.35, size * 0.18]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
    </Float>
  );
}

function Pin({ position, color = C.orange }: { position: [number, number, number]; color?: string }) {
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1.6}>
      <group position={position}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color={color} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.02, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.15, 0.36, 24]} />
          <meshStandardMaterial color={color} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.25, 0.2]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
    </Float>
  );
}

function SpeedLines() {
  const group = useRef<THREE.Group>(null);
  const lines = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ y: 0.15 + Math.random() * 2.2, z: (Math.random() - 0.5) * 2.6, x: -2 - Math.random() * 6, len: 0.4 + Math.random() * 1.1, s: 5 + Math.random() * 5, key: i })),
    [],
  );
  useFrame((_, d) => {
    group.current?.children.forEach((m, i) => {
      m.position.x -= d * lines[i].s;
      if (m.position.x < -8) m.position.x = -2.3;
    });
  });
  return (
    <group ref={group}>
      {lines.map((l) => (
        <mesh key={l.key} position={[l.x, l.y, l.z]}>
          <boxGeometry args={[l.len, 0.025, 0.025]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function useRadialFade() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "#999");
    grd.addColorStop(0.5, "#555");
    grd.addColorStop(1, "#000");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
}

function Road() {
  const fade = useRadialFade();
  const dashes = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    dashes.current?.children.forEach((m) => {
      m.position.x -= d * 4;
      if (m.position.x < -5) m.position.x += 10;
      m.position.x = Math.min(m.position.x, 5);
      ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.75 * Math.max(0, 1 - Math.abs(m.position.x) / 4.2);
    });
  });
  return (
    <group position={[0, 0.005, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.7, 64]} />
        <meshBasicMaterial color="#2a3f7a" alphaMap={fade} transparent depthWrite={false} />
      </mesh>
      <group ref={dashes}>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-5 + i * 1, 0.01, 1.35]}>
            <planeGeometry args={[0.5, 0.07]} />
            <meshBasicMaterial color={C.amber} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }) => {
    if (!g.current) return;
    const target = -0.55 + pointer.x * 0.25 + Math.sin(clock.elapsedTime * 0.3) * 0.06;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, target, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, pointer.y * -0.06, 0.05);
  });
  return <group ref={g}>{children}</group>;
}

export default function TruckScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [6.4, 3.7, 8.2], fov: 32 }} gl={{ antialias: true, alpha: true }} onCreated={({ camera }) => camera.lookAt(0, 1.1, 0)}>
      <hemisphereLight args={["#fff1e0", "#1b3d8f", 0.9]} />
      <directionalLight position={[5, 8, 5]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} color="#fff4e6" />
      <directionalLight position={[-6, 3, -4]} intensity={0.9} color="#ffb340" />
      <pointLight position={[3.4, 0.9, 0]} intensity={4} distance={4} color="#ffd27a" />
      <Rig>
        <Road />
        <Truck />
        <SpeedLines />
        <MovingBox position={[-2.6, 3.2, 0.8]} size={0.55} rot={0.5} />
        <MovingBox position={[0.6, 3.6, -0.6]} size={0.42} rot={-0.4} speed={2} />
        <MovingBox position={[-0.9, 3.7, 1.4]} size={0.32} rot={1} speed={2.4} />
        <Pin position={[2.7, 2.7, -1.2]} />
        <Pin position={[-3.4, 1.9, -1.6]} color="#13b5a3" />
        <Sparkles count={40} scale={[8, 4, 5]} position={[0, 2, 0]} size={2.2} speed={0.4} color="#ffd9a8" />
      </Rig>
      <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={12} blur={2.4} far={4} color="#050b1f" />
    </Canvas>
  );
}

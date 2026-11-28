"use client";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/** Product-studio style truck: parked, softly lit, auto-rotating and draggable. */
const C = {
  body: "#f4f5f6",
  cab: "#1a3a63",
  accent: "#e2581d",
  dark: "#1b1f27",
  glass: "#8fa6c2",
  rim: "#b9c0ca",
  cardboard: "#bf9360",
  tape: "#d9b57c",
};

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.32, 36]} />
        <meshStandardMaterial color={C.dark} roughness={0.9} />
      </mesh>
      {[0.165, -0.165].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.23, 0.23, 0.01, 28]} />
          <meshStandardMaterial color={C.rim} metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Truck() {
  return (
    <group position={[0.2, 0, 0]}>
      {/* chassis */}
      <mesh position={[-0.05, 0.52, 0]} castShadow>
        <boxGeometry args={[4.7, 0.2, 1.35]} />
        <meshStandardMaterial color={C.dark} roughness={0.8} />
      </mesh>
      {/* cargo box */}
      <RoundedBox args={[3.2, 1.95, 1.74]} radius={0.05} smoothness={4} position={[-0.6, 1.62, 0]} castShadow>
        <meshStandardMaterial color={C.body} roughness={0.5} />
      </RoundedBox>
      {/* single accent stripe */}
      <mesh position={[-0.6, 0.86, 0]}>
        <boxGeometry args={[3.21, 0.1, 1.755]} />
        <meshStandardMaterial color={C.accent} roughness={0.5} />
      </mesh>
      {/* navy livery panel on both sides */}
      {[0.875, -0.875].map((z) => (
        <mesh key={z} position={[-0.6, 1.7, z]}>
          <boxGeometry args={[2.6, 0.5, 0.01]} />
          <meshStandardMaterial color={C.cab} roughness={0.5} />
        </mesh>
      ))}
      {/* rear doors */}
      <mesh position={[-2.205, 1.62, 0]}>
        <boxGeometry args={[0.01, 1.8, 0.02]} />
        <meshStandardMaterial color="#c5cad1" />
      </mesh>
      {[0.45, -0.45].map((z) => (
        <mesh key={z} position={[-2.21, 1.55, z]}>
          <boxGeometry args={[0.03, 0.9, 0.04]} />
          <meshStandardMaterial color="#9aa1ab" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* cab */}
      <RoundedBox args={[1.35, 1.5, 1.68]} radius={0.12} smoothness={4} position={[1.72, 1.22, 0]} castShadow>
        <meshStandardMaterial color={C.cab} roughness={0.35} metalness={0.15} />
      </RoundedBox>
      <mesh position={[2.39, 1.5, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.04, 0.62, 1.44]} />
        <meshStandardMaterial color={C.glass} metalness={0.3} roughness={0.15} />
      </mesh>
      {[0.845, -0.845].map((z) => (
        <mesh key={z} position={[1.85, 1.5, z]}>
          <boxGeometry args={[0.75, 0.55, 0.01]} />
          <meshStandardMaterial color={C.glass} metalness={0.3} roughness={0.15} />
        </mesh>
      ))}
      {/* bumper, grille, lights */}
      <mesh position={[2.42, 0.52, 0]}>
        <boxGeometry args={[0.16, 0.24, 1.7]} />
        <meshStandardMaterial color={C.dark} roughness={0.7} />
      </mesh>
      <mesh position={[2.4, 0.86, 0]}>
        <boxGeometry args={[0.03, 0.3, 0.9]} />
        <meshStandardMaterial color="#2b3442" />
      </mesh>
      {[0.62, -0.62].map((z) => (
        <mesh key={z} position={[2.4, 0.86, z]}>
          <boxGeometry args={[0.03, 0.14, 0.26]} />
          <meshStandardMaterial color="#ffffff" emissive="#fff4dd" emissiveIntensity={0.8} />
        </mesh>
      ))}
      {[0.95, -0.95].map((z) => (
        <mesh key={z} position={[2.2, 1.5, z]}>
          <boxGeometry args={[0.07, 0.26, 0.05]} />
          <meshStandardMaterial color={C.dark} />
        </mesh>
      ))}
      {[1.75, -0.9, -1.72].flatMap((x) => [0.72, -0.72].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.4, z]} />))}
    </group>
  );
}

function Box({ position, size, rot = 0 }: { position: [number, number, number]; size: [number, number, number]; rot?: number }) {
  return (
    <group position={position} rotation={[0, rot, 0]}>
      <mesh castShadow position={[0, size[1] / 2, 0]}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={C.cardboard} roughness={0.95} />
      </mesh>
      <mesh position={[0, size[1] + 0.002, 0]}>
        <boxGeometry args={[size[0] * 0.2, 0.004, size[2] + 0.004]} />
        <meshStandardMaterial color={C.tape} roughness={0.7} />
      </mesh>
    </group>
  );
}

export default function TruckScene() {
  // drag-to-rotate only with a mouse, so touch users can still scroll the page
  const fine = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
  return (
    <Canvas style={{ touchAction: "pan-y" }} shadows dpr={[1, 1.75]} camera={{ position: [6.2, 3.1, 7.2], fov: 30 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#ffffff", "#c9ced6", 0.7]} />
      <directionalLight position={[4, 8, 6]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-6, 4, -4]} intensity={0.6} />
      <group position={[0, -0.6, 0]}>
        <Truck />
        <Box position={[-3.15, 0, 0.6]} size={[0.6, 0.5, 0.6]} rot={0.2} />
        <Box position={[-3.1, 0.5, 0.55]} size={[0.45, 0.38, 0.45]} rot={-0.15} />
        <Box position={[-3.25, 0, -0.35]} size={[0.5, 0.42, 0.5]} rot={-0.3} />
        <ContactShadows position={[0, 0.001, 0]} opacity={0.4} scale={14} blur={2.2} far={3} />
      </group>
      <OrbitControls enableRotate={fine} enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.15} target={[-0.3, 0.6, 0]} />
    </Canvas>
  );
}

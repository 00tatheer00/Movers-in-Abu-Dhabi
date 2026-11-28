"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Night drive: the truck cruises along an Abu Dhabi road. */
const C = {
  body: "#f3f1ec",
  cab: "#f2a93b",
  navy: "#0b1a33",
  dark: "#141a26",
  glass: "#1d3157",
  rim: "#c7ccd4",
};

function Wheel({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  // spin around the axle so the wheel rolls forward (+x)
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y -= d * 7; });
  return (
    <group position={position}>
      <group ref={ref} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.32, 32]} />
          <meshStandardMaterial color={C.dark} roughness={0.9} />
        </mesh>
        {[0.165, -0.165].map((y) => (
          <group key={y} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.22, 0.01, 24]} />
              <meshStandardMaterial color={C.rim} metalness={0.7} roughness={0.3} />
            </mesh>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.12, y > 0 ? 0.008 : -0.008, Math.sin((i / 5) * Math.PI * 2) * 0.12]}>
                <cylinderGeometry args={[0.028, 0.028, 0.012, 8]} />
                <meshStandardMaterial color={C.navy} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

function Beam({ z }: { z: number }) {
  const geo = useMemo(() => {
    const g = new THREE.ConeGeometry(0.6, 2.2, 24, 1, true);
    g.translate(0, -1.1, 0);
    g.rotateZ(Math.PI / 2);
    return g;
  }, []);
  return (
    <mesh geometry={geo} position={[2.45, 0.86, z]} rotation={[0, 0, -0.08]}>
      <meshBasicMaterial color="#ffd89a" transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Truck() {
  const body = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (body.current) body.current.position.y = Math.sin(clock.elapsedTime * 10) * 0.01; });
  return (
    <group>
      <group ref={body}>
        <mesh position={[-0.05, 0.52, 0]} castShadow>
          <boxGeometry args={[4.7, 0.2, 1.35]} />
          <meshStandardMaterial color={C.dark} roughness={0.8} />
        </mesh>
        <RoundedBox args={[3.2, 1.95, 1.74]} radius={0.06} smoothness={4} position={[-0.6, 1.62, 0]} castShadow>
          <meshStandardMaterial color={C.body} roughness={0.45} />
        </RoundedBox>
        {/* livery */}
        {[0.875, -0.875].map((z) => (
          <group key={z}>
            <mesh position={[-0.6, 1.72, z]}>
              <boxGeometry args={[2.7, 0.62, 0.01]} />
              <meshStandardMaterial color={C.navy} roughness={0.5} />
            </mesh>
            <mesh position={[-1.55, 1.72, z * 1.004]}>
              <boxGeometry args={[0.36, 0.36, 0.01]} />
              <meshStandardMaterial color={C.cab} emissive={C.cab} emissiveIntensity={0.15} />
            </mesh>
            <mesh position={[-0.45, 1.8, z * 1.004]}>
              <boxGeometry args={[1.4, 0.08, 0.01]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.65, 1.64, z * 1.004]}>
              <boxGeometry args={[1.0, 0.06, 0.01]} />
              <meshStandardMaterial color={C.cab} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.6, 0.85, 0]}>
          <boxGeometry args={[3.21, 0.1, 1.755]} />
          <meshStandardMaterial color={C.cab} roughness={0.5} />
        </mesh>
        {/* cab */}
        <RoundedBox args={[1.35, 1.5, 1.68]} radius={0.14} smoothness={4} position={[1.72, 1.22, 0]} castShadow>
          <meshStandardMaterial color={C.cab} roughness={0.3} metalness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.95, 0.28, 1.5]} radius={0.1} position={[1.5, 2.05, 0]}>
          <meshStandardMaterial color={C.navy} roughness={0.4} />
        </RoundedBox>
        <mesh position={[2.39, 1.5, 0]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.04, 0.62, 1.44]} />
          <meshStandardMaterial color={C.glass} metalness={0.8} roughness={0.08} emissive="#2a4a80" emissiveIntensity={0.25} />
        </mesh>
        {[0.845, -0.845].map((z) => (
          <mesh key={z} position={[1.85, 1.5, z]}>
            <boxGeometry args={[0.75, 0.55, 0.01]} />
            <meshStandardMaterial color={C.glass} metalness={0.8} roughness={0.08} emissive="#2a4a80" emissiveIntensity={0.2} />
          </mesh>
        ))}
        <mesh position={[2.42, 0.52, 0]}>
          <boxGeometry args={[0.16, 0.24, 1.7]} />
          <meshStandardMaterial color={C.dark} roughness={0.6} />
        </mesh>
        <mesh position={[2.4, 0.86, 0]}>
          <boxGeometry args={[0.03, 0.3, 0.9]} />
          <meshStandardMaterial color={C.dark} />
        </mesh>
        {[0.62, -0.62].map((z) => (
          <mesh key={z} position={[2.41, 0.86, z]}>
            <boxGeometry args={[0.03, 0.15, 0.27]} />
            <meshStandardMaterial color="#fff6e0" emissive="#ffd38a" emissiveIntensity={3} />
          </mesh>
        ))}
        {[0.7, -0.7].map((z) => (
          <mesh key={z} position={[-2.22, 0.78, z]}>
            <boxGeometry args={[0.03, 0.14, 0.2]} />
            <meshStandardMaterial color="#ff3b3b" emissive="#ff2a2a" emissiveIntensity={2.5} />
          </mesh>
        ))}
        {[0.95, -0.95].map((z) => (
          <mesh key={z} position={[2.2, 1.5, z]}>
            <boxGeometry args={[0.07, 0.26, 0.05]} />
            <meshStandardMaterial color={C.dark} />
          </mesh>
        ))}
        <Beam z={0.62} />
        <Beam z={-0.62} />
      </group>
      {[1.75, -0.9, -1.72].flatMap((x) => [0.72, -0.72].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.4, z]} />))}
    </group>
  );
}

function Road() {
  const dashes = useRef<THREE.Group>(null);
  const lamps = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    dashes.current?.children.forEach((m) => {
      m.position.x -= d * 5;
      if (m.position.x < -7) m.position.x += 14;
      ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.85 * Math.max(0, 1 - Math.abs(m.position.x) / 5);
    });
    lamps.current?.children.forEach((m) => {
      m.position.x -= d * 5;
      if (m.position.x < -9) m.position.x += 18;
      m.scale.setScalar(Math.max(0.001, Math.min(1, (6.5 - Math.abs(m.position.x)) / 1.5)));
    });
  });
  const fade = useMemo(() => {
    // soft fade on all four edges so the road melts into the night
    const c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    const g = c.getContext("2d")!;
    const gx = g.createLinearGradient(0, 0, 256, 0);
    gx.addColorStop(0, "rgba(255,255,255,0)"); gx.addColorStop(0.3, "#fff"); gx.addColorStop(0.7, "#fff"); gx.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gx; g.fillRect(0, 0, 256, 64);
    g.globalCompositeOperation = "destination-in";
    const gy = g.createLinearGradient(0, 0, 0, 64);
    gy.addColorStop(0, "rgba(255,255,255,0)"); gy.addColorStop(0.3, "#fff"); gy.addColorStop(0.7, "#fff"); gy.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gy; g.fillRect(0, 0, 256, 64);
    // alphaMap reads the green channel, so paint luminance from alpha
    const img = g.getImageData(0, 0, 256, 64);
    for (let i = 0; i < img.data.length; i += 4) { const a = img.data[i + 3]; img.data[i] = img.data[i + 1] = img.data[i + 2] = a; img.data[i + 3] = 255; }
    g.globalCompositeOperation = "source-over";
    g.putImageData(img, 0, 0);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.2]}>
        <planeGeometry args={[13, 5.2]} />
        <meshStandardMaterial color="#121c30" roughness={0.85} alphaMap={fade} transparent depthWrite={false} />
      </mesh>
      <group ref={dashes}>
        {Array.from({ length: 14 }, (_, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-7 + i, 0.006, 1.25]}>
            <planeGeometry args={[0.5, 0.07]} />
            <meshBasicMaterial color="#f2a93b" transparent opacity={0.8} />
          </mesh>
        ))}
      </group>
      <group ref={lamps}>
        {Array.from({ length: 4 }, (_, i) => (
          <group key={i} position={[-9 + i * 4.5, 0, -2.4]}>
            <mesh position={[0, 1.6, 0]}>
              <cylinderGeometry args={[0.035, 0.05, 3.2, 8]} />
              <meshStandardMaterial color="#3a4660" />
            </mesh>
            <mesh position={[0.3, 3.2, 0.25]} rotation={[0.6, 0, 0]}>
              <boxGeometry args={[0.07, 0.07, 0.65]} />
              <meshStandardMaterial color="#3a4660" />
            </mesh>
            <mesh position={[0.3, 3.12, 0.5]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color="#fff2d6" emissive="#ffd38a" emissiveIntensity={4} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Widen the lens on narrow (phone) canvases so the whole truck stays in frame. */
function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    cam.fov = aspect < 1.1 ? 38 : aspect < 1.4 ? 34 : 30;
    cam.updateProjectionMatrix();
    cam.lookAt(0, 1.0, 0);
  }, [camera, size]);
  return null;
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, -0.5 + pointer.x * 0.18, 0.04);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, pointer.y * -0.04, 0.04);
  });
  return <group ref={g}>{children}</group>;
}

export default function TruckScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [7.6, 3.4, 9.2], fov: 30 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }} onCreated={({ camera }) => camera.lookAt(0, 1.0, 0)}>
      <hemisphereLight args={["#9db4e0", "#0b1a33", 0.9]} />
      <directionalLight position={[-5, 6, 4]} intensity={1.4} color="#cfdcff" />
      <directionalLight position={[6, 3, -3]} intensity={1.2} color="#f2a93b" />
      <pointLight position={[0, 3.6, 2.5]} intensity={6} distance={7} color="#ffe2b0" />
      <pointLight position={[4.2, 0.9, 0]} intensity={5} distance={5} color="#ffd38a" />
      <ResponsiveCamera />
      <Rig>
        <Road />
        <Truck />
      </Rig>
      <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={10} blur={2.4} far={3} color="#000000" />
    </Canvas>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function Dumbbell() {
  const group = useRef<THREE.Group>(null);
  const metal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a1d",
        metalness: 0.92,
        roughness: 0.22,
        envMapIntensity: 1.1,
      }),
    [],
  );
  const plate = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141416",
        metalness: 0.75,
        roughness: 0.35,
        emissive: new THREE.Color("#ff5a1f"),
        emissiveIntensity: 0.08,
      }),
    [],
  );
  const accent = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ff5a1f",
        metalness: 0.4,
        roughness: 0.35,
        emissive: new THREE.Color("#ff5a1f"),
        emissiveIntensity: 0.55,
      }),
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.18;
    group.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    group.current.position.y = Math.sin(t * 0.7) * 0.12;
  });

  return (
    <group ref={group} scale={1.15}>
      <mesh material={metal} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 2.5, 32]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.05, 0, 0]}>
          <mesh material={plate} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.55, 0.55, 0.12, 48]} />
          </mesh>
          <mesh material={plate} rotation={[0, 0, Math.PI / 2]} position={[side * 0.14, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.1, 48]} />
          </mesh>
          <mesh material={accent} rotation={[0, 0, Math.PI / 2]} position={[side * 0.24, 0, 0]}>
            <torusGeometry args={[0.28, 0.018, 12, 48]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Embers() {
  const points = useRef<THREE.Points>(null);
  const { count, positions, speeds } = useMemo(() => {
    const count = 700;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = 0.15 + Math.random() * 0.35;
    }
    return { count, positions, speeds };
  }, []);

  useFrame((state, delta) => {
    if (!points.current) return;
    const arr = points.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i += 1) {
      arr[i * 3 + 1] += speeds[i] * delta;
      if (arr[i * 3 + 1] > 4) arr[i * 3 + 1] = -4;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#ff5a1f"
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Rig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.55, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * 0.25, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <fog attach="fog" args={["#0a0a0b", 4.5, 11]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 6, 3]} intensity={40} angle={0.35} penumbra={0.8} color="#ff8a4c" />
      <pointLight position={[-3, -1, 2]} intensity={12} color="#ff5a1f" />
      <directionalLight position={[-2, 2, 4]} intensity={1.2} color="#f5f3ef" />
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.25}>
        <Dumbbell />
      </Float>
      <Embers />
      <Rig />
    </Canvas>
  );
}

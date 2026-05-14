'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SparkEffectProps {
  active: boolean;
  position: [number, number, number];
}

export function SparkEffect({ active, position }: SparkEffectProps) {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 80;

  const { geo, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      vel[i * 3] = (Math.random() - 0.5) * 0.15;
      vel[i * 3 + 1] = Math.random() * 0.12;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { geo: geometry, velocities: vel };
  }, []);

  const lifetimes = useRef(new Float32Array(count).fill(0));
  const posStore = useRef(new Float32Array(count * 3));

  useFrame(() => {
    if (!active) return;
    const pos = geo.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      lifetimes.current[i] += 0.04;
      if (lifetimes.current[i] > 1) {
        lifetimes.current[i] = 0;
        posStore.current[i * 3] = 0;
        posStore.current[i * 3 + 1] = 0;
        posStore.current[i * 3 + 2] = 0;
      }
      posStore.current[i * 3] += velocities[i * 3];
      posStore.current[i * 3 + 1] += velocities[i * 3 + 1] - 0.003;
      posStore.current[i * 3 + 2] += velocities[i * 3 + 2];

      pos[i * 3] = posStore.current[i * 3];
      pos[i * 3 + 1] = posStore.current[i * 3 + 1];
      pos[i * 3 + 2] = posStore.current[i * 3 + 2];
    }
    geo.attributes.position.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <group position={position}>
      <points ref={particlesRef} geometry={geo}>
        <pointsMaterial color="#ffaa00" size={0.06} transparent opacity={0.9} />
      </points>
      <pointLight color="#ff6600" intensity={3} distance={3} decay={2} />
    </group>
  );
}

interface RainEffectProps {
  active: boolean;
}

export function RainEffect({ active }: RainEffectProps) {
  const rainRef = useRef<THREE.Points>(null);
  const count = 1200;

  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geometry;
  }, []);

  useFrame(() => {
    if (!rainRef.current || !active) return;
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= 0.25;
      if (pos[i * 3 + 1] < -1) {
        pos[i * 3 + 1] = 20;
        pos[i * 3] = (Math.random() - 0.5) * 30;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <points ref={rainRef} geometry={geo}>
      <pointsMaterial color="#aaddff" size={0.06} transparent opacity={0.6} />
    </points>
  );
}

interface WaterRisingProps {
  active: boolean;
  level: number;
}

export function WaterRising({ active, level }: WaterRisingProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetY = (level / 100) * 1.5 - 0.8;

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      active ? targetY : -1.5,
      0.02
    );
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, active ? 0.55 : 0, 0.02);
  });

  return (
    <mesh ref={meshRef} position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#1a6fa8" transparent opacity={0} roughness={0.1} metalness={0.3} />
    </mesh>
  );
}

interface DataPulseProps {
  active: boolean;
  from: [number, number, number];
  to: [number, number, number];
}

export function DataPulse({ active, from, to }: DataPulseProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current || !active) return;
    progressRef.current = (progressRef.current + delta * 0.4) % 1;

    const p = progressRef.current;
    meshRef.current.position.set(
      from[0] + (to[0] - from[0]) * p,
      from[1] + (to[1] - from[1]) * p + Math.sin(p * Math.PI) * 0.5,
      from[2] + (to[2] - from[2]) * p
    );
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.8 + Math.sin(Date.now() * 0.005) * 0.3;
  });

  if (!active) return null;

  return (
    <mesh ref={meshRef} position={from}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={1} />
    </mesh>
  );
}

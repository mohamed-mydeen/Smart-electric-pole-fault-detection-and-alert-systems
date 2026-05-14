'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ElectricPoleProps {
  position: [number, number, number];
  isSmart?: boolean;
  tiltAngle?: number;
  powerActive?: boolean;
  greenLED?: boolean;
  redLED?: boolean;
  buzzerActive?: boolean;
  lcdMessage?: string;
  wireCut?: boolean;
  sparkPos?: [number, number, number] | null;
}

export function ElectricPole({
  position,
  isSmart = false,
  tiltAngle = 0,
  powerActive = true,
  greenLED = true,
  redLED = false,
  buzzerActive = false,
  lcdMessage = 'SYSTEM NORMAL',
}: ElectricPoleProps) {
  const poleGroupRef = useRef<THREE.Group>(null);
  const redLEDRef = useRef<THREE.PointLight>(null);
  const greenLEDRef = useRef<THREE.PointLight>(null);
  const buzzerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (poleGroupRef.current) {
      const targetTilt = (tiltAngle * Math.PI) / 180;
      poleGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        poleGroupRef.current.rotation.z,
        targetTilt,
        delta * 1.5
      );
    }
    if (redLEDRef.current) {
      const t = Date.now() * 0.006;
      redLEDRef.current.intensity = redLED ? (0.5 + Math.sin(t) * 0.5) * 2 : 0;
    }
    if (greenLEDRef.current) {
      greenLEDRef.current.intensity = greenLED && powerActive ? 1.5 : 0;
    }
    if (buzzerRef.current && buzzerActive) {
      const s = 1 + Math.sin(Date.now() * 0.015) * 0.05;
      buzzerRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={poleGroupRef} position={position}>
      {/* Concrete Base */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.5, 8]} />
        <meshStandardMaterial color="#8a8a8a" roughness={0.9} />
      </mesh>

      {/* Main Pole */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 8, 12]} />
        <meshStandardMaterial color="#5c5c5c" roughness={0.7} metalness={0.4} />
      </mesh>

      {/* Crossarm */}
      <mesh position={[0, 6.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 3.5, 8]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.6} metalness={0.5} />
      </mesh>

      {/* Insulators */}
      {[-1.5, 0, 1.5].map((x, i) => (
        <group key={i} position={[x, 6.8, 0]}>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.25, 8]} />
            <meshStandardMaterial color="#cc3333" roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.35, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#aa2222" roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Street Light Arm */}
      <mesh position={[0.8, 6.5, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.025, 0.03, 1.2, 6]} />
        <meshStandardMaterial color="#5c5c5c" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Street Light */}
      <mesh position={[1.25, 6.2, 0]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial
          color={powerActive ? '#ffffcc' : '#555555'}
          emissive={powerActive ? '#ffff88' : '#000000'}
          emissiveIntensity={powerActive ? 1.5 : 0}
        />
      </mesh>
      {powerActive && (
        <pointLight position={[1.25, 6.2, 0]} color="#ffeeaa" intensity={1} distance={5} decay={2} />
      )}

      {/* Smart Pole Components */}
      {isSmart && (
        <>
          {/* ESP32 Controller Box */}
          <mesh position={[0.18, 4.8, 0]}>
            <boxGeometry args={[0.28, 0.18, 0.14]} />
            <meshStandardMaterial color="#1a3a5c" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0.18, 4.8, 0.072]}>
            <boxGeometry args={[0.24, 0.14, 0.01]} />
            <meshStandardMaterial color="#0d2a3d" roughness={0.3} metalness={0.8} />
          </mesh>

          {/* LCD Display */}
          <mesh position={[0.18, 5.2, 0]}>
            <boxGeometry args={[0.35, 0.18, 0.06]} />
            <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0.18, 5.2, 0.032]}>
            <boxGeometry args={[0.30, 0.13, 0.01]} />
            <meshStandardMaterial
              color={powerActive ? '#002200' : '#001100'}
              emissive={powerActive ? '#00aa44' : '#000000'}
              emissiveIntensity={powerActive ? 0.8 : 0}
            />
          </mesh>

          {/* GSM Module */}
          <mesh position={[-0.18, 4.8, 0]}>
            <boxGeometry args={[0.22, 0.14, 0.1]} />
            <meshStandardMaterial color="#2a1a5c" roughness={0.4} metalness={0.6} />
          </mesh>
          {/* GSM Antenna */}
          <mesh position={[-0.18, 5.1, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 0.35, 6]} />
            <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Relay Module */}
          <mesh position={[0.18, 4.4, 0]}>
            <boxGeometry args={[0.22, 0.12, 0.1]} />
            <meshStandardMaterial color="#1a5c1a" roughness={0.4} metalness={0.5} />
          </mesh>

          {/* Current Sensor */}
          <mesh position={[-0.18, 4.4, 0]}>
            <boxGeometry args={[0.16, 0.1, 0.08]} />
            <meshStandardMaterial color="#3a3a1a" roughness={0.5} metalness={0.5} />
          </mesh>

          {/* Water Sensor */}
          <mesh position={[0, 4.0, 0.1]}>
            <boxGeometry args={[0.12, 0.08, 0.04]} />
            <meshStandardMaterial color="#1a3a5c" roughness={0.4} metalness={0.6} />
          </mesh>

          {/* Tilt Sensor */}
          <mesh position={[0, 3.7, 0.1]}>
            <cylinderGeometry args={[0.04, 0.04, 0.1, 8]} />
            <meshStandardMaterial color="#5c3a1a" roughness={0.4} metalness={0.5} />
          </mesh>

          {/* Green LED */}
          <mesh position={[0.12, 5.55, 0.08]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={greenLED && powerActive ? '#00ff44' : '#113311'}
              emissive={greenLED && powerActive ? '#00ff44' : '#000000'}
              emissiveIntensity={greenLED && powerActive ? 2 : 0}
            />
          </mesh>
          <pointLight ref={greenLEDRef} position={[0.12, 5.55, 0.15]} color="#00ff44" intensity={greenLED && powerActive ? 1.5 : 0} distance={2} decay={2} />

          {/* Red LED */}
          <mesh position={[0.24, 5.55, 0.08]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={redLED ? '#ff2200' : '#331100'}
              emissive={redLED ? '#ff2200' : '#000000'}
              emissiveIntensity={redLED ? 2 : 0}
            />
          </mesh>
          <pointLight ref={redLEDRef} position={[0.24, 5.55, 0.15]} color="#ff2200" intensity={redLED ? 2 : 0} distance={3} decay={2} />

          {/* Buzzer */}
          <mesh ref={buzzerRef} position={[0, 5.55, 0.1]}>
            <cylinderGeometry args={[0.05, 0.05, 0.06, 12]} />
            <meshStandardMaterial
              color={buzzerActive ? '#ffaa00' : '#555500'}
              emissive={buzzerActive ? '#ffaa00' : '#000000'}
              emissiveIntensity={buzzerActive ? 1 : 0}
            />
          </mesh>

          {/* Warning Box */}
          <mesh position={[0, 6.0, 0.05]}>
            <boxGeometry args={[0.4, 0.12, 0.06]} />
            <meshStandardMaterial color="#cc8800" roughness={0.3} metalness={0.4} />
          </mesh>
        </>
      )}
    </group>
  );
}

interface ElectricWireProps {
  from: [number, number, number];
  to: [number, number, number];
  cut?: boolean;
  cutProgress?: number;
  powerActive?: boolean;
}

export function ElectricWire({ from, to, cut = false, cutProgress = 0, powerActive = true }: ElectricWireProps) {
  const wireRef = useRef<THREE.Mesh>(null);

  const midPoint: [number, number, number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2 - 0.5,
    (from[2] + to[2]) / 2,
  ];

  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const angle = Math.atan2(dx, dz);

  if (cut && cutProgress > 0.5) {
    return null;
  }

  return (
    <mesh
      ref={wireRef}
      position={midPoint}
      rotation={[Math.atan2(dy, Math.sqrt(dx * dx + dz * dz)), angle, 0]}
    >
      <cylinderGeometry args={[0.02, 0.02, length, 6]} />
      <meshStandardMaterial
        color={powerActive ? '#111111' : '#333333'}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}

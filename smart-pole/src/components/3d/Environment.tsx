'use client';

import * as THREE from 'three';

export function EBOffice({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main Building */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[3.5, 2.5, 2.5]} />
        <meshStandardMaterial color="#1a2a3a" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[3.7, 0.18, 2.7]} />
        <meshStandardMaterial color="#0d1a27" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Roof Edge Line (neon blue) */}
      <mesh position={[0, 2.56, 0]}>
        <boxGeometry args={[3.75, 0.05, 2.75]} />
        <meshStandardMaterial color="#00aaff" emissive="#00aaff" emissiveIntensity={1.2} />
      </mesh>

      {/* Windows */}
      {[-1.1, 0, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 1.2, 1.26]}>
          <boxGeometry args={[0.6, 0.55, 0.01]} />
          <meshStandardMaterial
            color="#00ddff"
            emissive="#00aacc"
            emissiveIntensity={0.6}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}

      {/* Door */}
      <mesh position={[0, 0.45, 1.26]}>
        <boxGeometry args={[0.65, 1.1, 0.01]} />
        <meshStandardMaterial color="#0d2233" roughness={0.5} />
      </mesh>

      {/* EB Sign */}
      <mesh position={[0, 2.1, 1.27]}>
        <boxGeometry args={[2.2, 0.35, 0.02]} />
        <meshStandardMaterial color="#00aaff" emissive="#0066cc" emissiveIntensity={0.7} />
      </mesh>

      {/* Communication Tower Base */}
      <mesh position={[0, 2.65, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 6]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Tower Main */}
      <mesh position={[0, 4.0, 0]}>
        <cylinderGeometry args={[0.04, 0.07, 2.5, 6]} />
        <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Tower Arms */}
      {[0, Math.PI / 2].map((rot, i) => (
        <group key={i} rotation={[0, rot, 0]}>
          <mesh position={[0, 3.5, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
            <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 3.9, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.9, 6]} />
            <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Blinking beacon */}
      <mesh position={[0, 5.3, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
      </mesh>
      <pointLight position={[0, 5.3, 0]} color="#ff2200" intensity={1} distance={4} decay={2} />

      {/* Building Lights */}
      <pointLight position={[0, 2.5, 2]} color="#00aaff" intensity={0.8} distance={5} decay={2} />
    </group>
  );
}

export function Ground() {
  return (
    <group>
      {/* Main ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.82, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1a2a1a" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.81, 7]}>
        <planeGeometry args={[30, 8]} />
        <meshStandardMaterial color="#1c1c1c" roughness={0.9} />
      </mesh>

      {/* Road Center Lines */}
      {[-4, -2, 0, 2, 4].map((x, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x * 1.2, -0.805, 7]}>
          <planeGeometry args={[0.12, 3]} />
          <meshStandardMaterial color="#ffee00" emissive="#ffcc00" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* Sidewalk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.81, 3]}>
        <planeGeometry args={[30, 2]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.8} />
      </mesh>

      {/* Grass patches */}
      {[[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([x, z], i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x as number, -0.808, z as number]}>
          <planeGeometry args={[6, 6]} />
          <meshStandardMaterial color="#1f3a1f" roughness={0.9} />
        </mesh>
      ))}

      {/* Curb lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 2]}>
        <planeGeometry args={[30, 0.15]} />
        <meshStandardMaterial color="#888888" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function Trees() {
  const positions: [number, number, number][] = [
    [-10, -0.3, -5], [-6, -0.3, -4], [10, -0.3, -5], [6, -0.3, -4],
    [-12, -0.3, 2], [12, -0.3, 2],
  ];

  return (
    <group>
      {positions.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 1.2, 6]} />
            <meshStandardMaterial color="#3d2010" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <coneGeometry args={[0.7, 2, 8]} />
            <meshStandardMaterial color="#1a4a1a" roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <coneGeometry args={[0.5, 1.4, 8]} />
            <meshStandardMaterial color="#226622" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

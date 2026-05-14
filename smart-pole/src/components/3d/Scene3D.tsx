'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useSimulation } from '@/context/SimulationContext';
import { ElectricPole, ElectricWire } from './ElectricPole';
import { EBOffice, Ground, Trees } from './Environment';
import { SparkEffect, RainEffect, WaterRising, DataPulse } from './Effects';

function SceneContent() {
  const { state } = useSimulation();
  const {
    scenario, animationPhase, powerActive,
    greenLED, redLED, buzzerActive, lcdMessage, sensorData,
  } = state;

  const wireCut = scenario === 'wireCut' && animationPhase >= 2;
  const isFlood = scenario === 'flood';
  const tiltAngle = scenario === 'tilt' ? sensorData.tiltAngle : 0;

  const leftPolePos:  [number, number, number] = [-7, 0, 0];
  const smartPolePos: [number, number, number] = [0,  0, 0];
  const rightPolePos: [number, number, number] = [7,  0, 0];
  const ebOfficePos:  [number, number, number] = [-12, -0.5, -8];
  const wireHeight = 6.65;

  return (
    <>
      {/* Fog */}
      <fog attach="fog" args={['#0a0f1a', 20, 60]} />

      {/* Lighting */}
      <ambientLight intensity={0.15} color="#334455" />
      <directionalLight position={[10, 20, 10]} intensity={0.5} color="#aabbcc" castShadow />
      <hemisphereLight args={['#334466', '#112211', 0.3]} />

      {/* Sky */}
      <Stars radius={80} depth={40} count={3000} factor={4} saturation={0.5} fade speed={1} />

      {/* Environment */}
      <Ground />
      <Trees />
      <EBOffice position={ebOfficePos} />

      {/* Left Normal Pole */}
      <ElectricPole position={leftPolePos} isSmart={false} powerActive={powerActive} />

      {/* Smart Pole (Middle) */}
      <ElectricPole
        position={smartPolePos}
        isSmart={true}
        tiltAngle={tiltAngle}
        powerActive={powerActive}
        greenLED={greenLED}
        redLED={redLED}
        buzzerActive={buzzerActive}
        lcdMessage={lcdMessage}
        wireCut={wireCut}
      />

      {/* Right Normal Pole */}
      <ElectricPole position={rightPolePos} isSmart={false} powerActive={powerActive} />

      {/* Wires — Left → Smart */}
      {[-1.5, 0, 1.5].map((offset, i) => (
        <ElectricWire
          key={`wl-${i}`}
          from={[leftPolePos[0] + offset * 0.5, wireHeight, 0]}
          to={[smartPolePos[0] + offset * 0.5, wireHeight, 0]}
          cut={wireCut && i === 1}
          cutProgress={animationPhase >= 2 ? 1 : 0}
          powerActive={powerActive}
        />
      ))}

      {/* Wires — Smart → Right */}
      {[-1.5, 0, 1.5].map((offset, i) => (
        <ElectricWire
          key={`wr-${i}`}
          from={[smartPolePos[0] + offset * 0.5, wireHeight, 0]}
          to={[rightPolePos[0] + offset * 0.5, wireHeight, 0]}
          powerActive={powerActive}
        />
      ))}

      {/* Effects */}
      <SparkEffect active={wireCut} position={[-3, wireHeight - 0.2, 0]} />
      <RainEffect active={isFlood && animationPhase >= 1} />
      <WaterRising active={isFlood && animationPhase >= 2} level={sensorData.waterLevel} />
      <DataPulse
        active={scenario === 'normal' || (state.alertSent && animationPhase >= 3)}
        from={[0, 6, 0]}
        to={[ebOfficePos[0], 4, ebOfficePos[2]]}
      />

      {/* Ground LED glow */}
      <pointLight
        position={[0, -0.5, 0]}
        color={redLED ? '#ff2200' : (greenLED && powerActive ? '#00ff44' : '#000000')}
        intensity={redLED ? 1.5 : (greenLED && powerActive ? 0.8 : 0)}
        distance={4}
        decay={2}
      />
    </>
  );
}

export function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [12, 8, 16], fov: 50, near: 0.1, far: 200 }}
        shadows
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minDistance={5}
          maxDistance={40}
          maxPolarAngle={Math.PI / 2.1}
          target={[0, 3, 0]}
          zoomSpeed={0.8}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}

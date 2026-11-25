'use client';

import { Suspense, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from '@react-three/drei';
import { setUi } from '@/lib/store';
import { BagRig } from './BagRig';
import { HotspotProjector } from './Hotspot';

/**
 * 3D-сцена. Полностью автономна: никаких HDRI/preset из облака,
 * отражения — от локальных Lightformer, свет — стандартные источники.
 */
export default function BagScene({ active }: { active: boolean }) {
  const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  const [lowPower, setLowPower] = useState(coarse);
  const [dpr, setDpr] = useState(coarse ? 1.5 : 1.75);

  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.4, 11.5], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      onPointerMissed={() => setUi({ hotspot: null })}
      // вертикальный свайп по сумке на телефоне — это скролл страницы
      style={{ touchAction: 'pan-y' }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setLowPower(true);
        }}
      />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 7, 6]} intensity={2.2} />
      <directionalLight position={[-6, 3, -4]} intensity={0.9} color="#d7defa" />
      <spotLight position={[0, 9, 4]} angle={0.5} penumbra={1} intensity={40} decay={2} />

      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        <color attach="background" args={['#d9d5cd']} />
        <Lightformer form="rect" intensity={4} position={[0, 6, -4]} rotation-x={Math.PI / 2} scale={[14, 6, 1]} />
        <Lightformer form="rect" intensity={3} position={[-7, 1, 1]} rotation-y={Math.PI / 2} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[7, 2, 2]} rotation-y={-Math.PI / 2} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[0, 1, 9]} scale={[10, 4, 1]} />
        <Lightformer form="ring" intensity={4} position={[4, 4, 7]} scale={2.5} />
      </Environment>

      <Suspense fallback={null}>
        <BagRig lowPower={lowPower} />
      </Suspense>
      <HotspotProjector />

      {!lowPower && (
        <ContactShadows position={[0, -2.1, 0]} opacity={0.42} scale={14} blur={2.6} far={5} resolution={256} />
      )}
    </Canvas>
  );
}

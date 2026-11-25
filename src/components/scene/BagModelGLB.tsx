'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { asset } from '@/lib/asset';
import { BAG, VACUUM_SCALE } from './geometry';
import { live } from './live';

/**
 * Загрузка настоящей модели из public/models/model-s.glb.
 * Draco-декодер — ЛОКАЛЬНЫЙ (public/draco/), без обращения к gstatic.com.
 * Модель автоматически вписывается в габариты 43 × 26 × 18 см.
 * Сжатие в режиме «Вакуум» — масштаб по толщине (оси Z).
 */
export function BagModelGLB({ url }: { url: string }) {
  const { scene } = useGLTF(url, asset('draco/'));
  const ref = useRef<THREE.Group>(null);

  const fitted = useMemo(() => {
    const root = scene.clone(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    root.position.sub(center);
    const k = BAG.h / Math.max(size.y, 1e-6);
    const g = new THREE.Group();
    g.add(root);
    g.scale.setScalar(k);
    return g;
  }, [scene]);

  useFrame(() => {
    if (ref.current) ref.current.scale.z = THREE.MathUtils.lerp(1, VACUUM_SCALE, live.vacuum);
  });

  return (
    <group ref={ref}>
      <primitive object={fitted} />
    </group>
  );
}

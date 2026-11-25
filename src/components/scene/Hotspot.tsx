'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import type { HotspotId } from '@/lib/store';
import { anchors, hotspotEls } from '@/lib/hotspot-registry';
import { live } from './live';

/**
 * 3D-хотспоты без drei <Html>: якоря в сцене + один проектор в useFrame,
 * который двигает обычные DOM-кнопки (HotspotLayer) через transform.
 * Видимость — по углу нормали к камере (без дорогого raycast/occlude).
 */

export function HotspotAnchor({
  id,
  position,
  normal,
}: {
  id: HotspotId;
  position: [number, number, number];
  normal: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  useEffect(() => {
    if (!ref.current) return;
    anchors.set(id, { obj: ref.current, normal });
    return () => {
      anchors.delete(id);
    };
  }, [id, normal]);
  return <group ref={ref} position={position} />;
}

const vPos = new THREE.Vector3();
const vN = new THREE.Vector3();
const vCam = new THREE.Vector3();
const q = new THREE.Quaternion();

export function HotspotProjector() {
  const size = useThree((s) => s.size);
  useFrame(({ camera }) => {
    anchors.forEach((a, id) => {
      const el = hotspotEls.get(id);
      if (!el) return;
      a.obj.getWorldPosition(vPos);
      a.obj.getWorldQuaternion(q);
      vN.set(...a.normal).applyQuaternion(q);
      vCam.copy(camera.position).sub(vPos).normalize();
      const facing = THREE.MathUtils.smoothstep(vN.dot(vCam), 0.08, 0.4);
      const vis = facing * live.hero;
      vPos.project(camera);
      const x = (vPos.x * 0.5 + 0.5) * size.width;
      const y = (-vPos.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = vis.toFixed(3);
      el.style.visibility = vis < 0.01 ? 'hidden' : 'visible';
      el.style.pointerEvents = vis > 0.5 ? 'auto' : 'none';
    });
  });
  return null;
}

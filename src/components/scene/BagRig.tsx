'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { PresentationControls } from '@react-three/drei';
import { easing } from 'maath';
import { getUi, HotspotId, scroll } from '@/lib/store';
import { asset } from '@/lib/asset';
import { live } from './live';
import { ProceduralBag } from './ProceduralBag';
import { BagModelGLB } from './BagModelGLB';

/**
 * Замена процедурной модели на настоящую — ОДНА строка:
 *   const MODEL_URL: string | null = 'models/model-s.glb';
 * Файл кладётся в public/models/. Draco-декодер уже лежит локально в public/draco/.
 */
const MODEL_URL: string | null = null;

type Key = { pos: [number, number, number]; rot: [number, number, number]; s: number; vac: number };

/** Ракурсы по главам скролла: 0 — hero, 1 — экономия, 2 — вода, 3 — чемодан. */
const DESKTOP: Key[] = [
  { pos: [1.5, -0.25, 0], rot: [0.1, -0.75, 0], s: 0.74, vac: 0 },
  { pos: [2.0, -0.15, 0], rot: [0.12, 0.7, 0], s: 0.78, vac: 1 },
  { pos: [-2.1, -0.1, 0], rot: [0.04, -0.5, 0.05], s: 0.78, vac: 0 },
  { pos: [2.0, -0.35, 0], rot: [1.1, 0.35, 0.1], s: 0.72, vac: 1 },
];
const MOBILE: Key[] = [
  { pos: [0, -0.5, 0], rot: [0.1, -0.6, 0], s: 0.56, vac: 0 },
  { pos: [0, 1.35, 0], rot: [0.12, 0.55, 0], s: 0.62, vac: 1 },
  { pos: [0, 1.35, 0], rot: [0.02, -0.32, 0.05], s: 0.62, vac: 0 },
  { pos: [0, 1.25, 0], rot: [1.15, 0.3, 0.1], s: 0.58, vac: 1 },
];

/** Ракурс «в фокусе» для каждого хотспота. */
const FOCUS: Record<HotspotId, { rot: [number, number]; zoom: number }> = {
  pump: { rot: [0.25, -0.18], zoom: 1.18 },
  zipper: { rot: [0.05, 0.12], zoom: 1.05 },
  material: { rot: [0.05, -1.15], zoom: 1.08 },
};

const ease = (t: number) => t * t * (3 - 2 * t);
const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
const tPos = new THREE.Vector3();
const tRot = new THREE.Euler();

export function BagRig({ lowPower }: { lowPower: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const placed = useRef(false);

  useFrame((state, dt) => {
    const g = rig.current;
    if (!g) return;    const { viewport, clock } = state;
    const narrow = viewport.aspect < 0.85;
    const keys = narrow ? MOBILE : DESKTOP;

    const c = THREE.MathUtils.clamp(scroll.chapter, 0, keys.length - 1);
    const i = Math.min(Math.floor(c), keys.length - 2);
    const t = ease(c - i);
    const a = keys[i], b = keys[i + 1];
    const pos = lerp3(a.pos, b.pos, t);
    const rot = lerp3(a.rot, b.rot, t);
    // подгоняем масштаб под ширину экрана (планшеты/узкие окна)
    const fit = narrow ? Math.min(1, viewport.width / 3.6) : Math.min(1, viewport.width / 9.5);
    const s = (a.s + (b.s - a.s) * t) * fit;
    const heroAmt = 1 - THREE.MathUtils.clamp(c * 4, 0, 1);

    // хотспот открыт → сумка поворачивается к детали (только на первом экране)
    const ui0 = getUi();
    const focus = ui0.hotspot ? FOCUS[ui0.hotspot] : null;
    let sFocus = 1;
    if (focus && heroAmt > 0.5) {
      rot[0] = focus.rot[0];
      rot[1] = focus.rot[1];
      sFocus = focus.zoom;
      if (!narrow) pos[0] -= 0.3;
    }

    // лёгкое «дыхание» на первом экране
    const time = clock.elapsedTime;
    pos[1] += Math.sin(time * 0.8) * 0.06 * heroAmt;
    rot[1] += Math.sin(time * 0.35) * 0.08 * heroAmt;

    if (!placed.current) {
      // первый кадр — сразу в нужную позу, без «прилёта» из центра
      g.position.set(...pos);
      g.rotation.set(...rot);
      g.scale.setScalar(s);
      placed.current = true;
    }
    easing.damp3(g.position, tPos.set(...pos), 0.35, dt);
    easing.dampE(g.rotation, tRot.set(...rot), 0.4, dt);
    easing.damp3(g.scale, s * sFocus, 0.35, dt);

    const ui = getUi();
    const scrollVac = a.vac + (b.vac - a.vac) * t;
    const targetVac = Math.max(ui.vacuum ? 1 : 0, scrollVac);
    // мягкое, без рывков сжатие/расправление
    easing.damp(live, 'vacuum', targetVac, 0.6, dt);
    easing.damp(live, 'cap', ui.hotspot === 'pump' && heroAmt > 0.5 ? 1 : 0, 0.3, dt);
    live.hero = heroAmt;
  });

  return (
    <group ref={rig}>
      <PresentationControls
        snap
        speed={1.4}
        zoom={1}
        polar={[-0.35, 0.45]}
        azimuth={[-Infinity, Infinity]}
        damping={0.3}
        cursor
      >
        {MODEL_URL ? <BagModelGLB url={asset(MODEL_URL)} /> : <ProceduralBag lowPower={lowPower} />}
      </PresentationControls>
    </group>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { PresentationControls } from '@react-three/drei';
import { easing } from 'maath';
import { getUi, scroll } from '@/lib/store';
import { readouts } from '@/lib/hotspot-registry';
import { live } from './live';
import { ProceduralBag } from './ProceduralBag';

/**
 * Scroll-driven анимация (в стиле презентаций Apple).
 *
 * Прогресс скролла `scroll.chapter` (0…3, пишет ScrollTrigger в Stage.tsx) напрямую
 * управляет таймлайном: позой, поворотом, толщиной (морф «вакуум»), крышкой насоса
 * и видимостью хотспотов. Lenis уже сглаживает скролл, поэтому здесь — только лёгкое
 * демпфирование. Хотспоты — якоря внутри меша, поэтому едут вместе с поверхностью.
 */

type V3 = [number, number, number];
interface Key {
  /** позиция на таймлайне скролла (в «главах») */
  at: number;
  pos: V3;
  rot: V3;
  s: number;
  /** 0 — обычная, 1 — сжатая */
  vac: number;
  /** 0 — крышка насоса закрыта, 1 — открыта */
  cap: number;
  /** видимость хотспотов */
  hs: number;
}

/**
 * Таймлайн. Глава 1 «Насос в работе» длинная: сумка разворачивается к насосу,
 * крышка открывается, затем при прокрутке сумка поворачивается в профиль
 * и сжимается по толщине, крышка закрывается.
 */
const DESKTOP: Key[] = [
  { at: 0, pos: [0, 0, 0], rot: [0.1, -0.6, 0], s: 0.8, vac: 0, cap: 0, hs: 1 },
  { at: 0.35, pos: [0, 0, 0], rot: [0.16, -0.12, 0], s: 0.8, vac: 0, cap: 1, hs: 1 },
  { at: 0.8, pos: [0, 0, 0], rot: [0.12, -1.05, 0], s: 0.8, vac: 1, cap: 1, hs: 1 },
  { at: 1.0, pos: [0, 0, 0], rot: [0.12, -1.2, 0], s: 0.8, vac: 1, cap: 0, hs: 1 },
  { at: 1.3, pos: [0, 0, 0], rot: [0.1, -1.0, 0], s: 0.8, vac: 1, cap: 0, hs: 0 },
  { at: 2, pos: [-2.1, -0.1, 0], rot: [0.04, -0.5, 0.05], s: 0.78, vac: 0, cap: 0, hs: 0 },
  { at: 3, pos: [2.0, -0.35, 0], rot: [1.1, 0.35, 0.1], s: 0.72, vac: 1, cap: 0, hs: 0 },
];
const MOBILE: Key[] = [
  { at: 0, pos: [0, 0.2, 0], rot: [0.1, -0.6, 0], s: 0.5, vac: 0, cap: 0, hs: 1 },
  { at: 0.35, pos: [0, 0.2, 0], rot: [0.16, -0.12, 0], s: 0.5, vac: 0, cap: 1, hs: 1 },
  { at: 0.8, pos: [0, 0.2, 0], rot: [0.12, -1.05, 0], s: 0.5, vac: 1, cap: 1, hs: 1 },
  { at: 1.0, pos: [0, 0.2, 0], rot: [0.12, -1.2, 0], s: 0.5, vac: 1, cap: 0, hs: 1 },
  { at: 1.3, pos: [0, 0.2, 0], rot: [0.1, -1.0, 0], s: 0.5, vac: 1, cap: 0, hs: 0 },
  { at: 2, pos: [0, 1.35, 0], rot: [0.02, -0.32, 0.05], s: 0.62, vac: 0, cap: 0, hs: 0 },
  { at: 3, pos: [0, 1.25, 0], rot: [1.15, 0.3, 0.1], s: 0.58, vac: 1, cap: 0, hs: 0 },
];

const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Значение таймлайна в точке c (сглаженная кусочная интерполяция). */
function sample(keys: Key[], c: number) {
  const last = keys[keys.length - 1];
  if (c <= keys[0].at) return { ...keys[0] };
  if (c >= last.at) return { ...last };
  let i = 0;
  while (i < keys.length - 2 && c > keys[i + 1].at) i++;
  const a = keys[i], b = keys[i + 1];
  const t = ease((c - a.at) / (b.at - a.at));
  return {
    at: c,
    pos: a.pos.map((v, k) => mix(v, b.pos[k], t)) as V3,
    rot: a.rot.map((v, k) => mix(v, b.rot[k], t)) as V3,
    s: mix(a.s, b.s, t),
    vac: mix(a.vac, b.vac, t),
    cap: mix(a.cap, b.cap, t),
    hs: mix(a.hs, b.hs, t),
  };
}

/** Для prefers-reduced-motion: без интерполяции — ближайший «кадр» главы. */
function nearestKey(keys: Key[], c: number) {
  const target = Math.round(c);
  let best = keys[0];
  for (const k of keys) if (Math.abs(k.at - target) < Math.abs(best.at - target)) best = k;
  return { ...best };
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

const tPos = new THREE.Vector3();
const tRot = new THREE.Euler();

export function BagRig({ lowPower }: { lowPower: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const placed = useRef(false);
  const reduced = usePrefersReducedMotion();
  // Вращение мышью/пальцем — только на первом экране, чтобы жест не спорил со скроллом
  const [dragEnabled, setDragEnabled] = useState(true);
  const dragRef = useRef(true);
  const lastPct = useRef(-1);

  useFrame((state, dt) => {
    const g = rig.current;
    if (!g) return;
    const { viewport } = state;
    const narrow = viewport.aspect < 0.85;
    const keys = narrow ? MOBILE : DESKTOP;
    const c = THREE.MathUtils.clamp(scroll.chapter, 0, 3);
    const k = reduced ? nearestKey(keys, c) : sample(keys, c);
    const fit = narrow ? Math.min(1, viewport.width / 3.6) : Math.min(1, viewport.width / 9.5);
    const s = k.s * fit;
    const inHero = c < 0.15;

    const want = inHero;
    if (want !== dragRef.current) {
      dragRef.current = want;
      setDragEnabled(want);
    }

    // Клик по хотспоту только открывает карточку: поза, масштаб и камера не меняются.
    // Автоматического вращения и «дыхания» нет — сумка стоит на месте; вращает только посетитель.
    const ui = getUi();

    const targetVac = Math.max(ui.vacuum ? 1 : 0, k.vac);
    const targetCap = k.cap;

    if (reduced || !placed.current) {
      // reduced motion: мгновенная смена кадров без анимации; первый кадр — сразу в позу
      g.position.set(...k.pos);
      g.rotation.set(...k.rot);
      g.scale.setScalar(s);
      live.vacuum = targetVac;
      live.cap = targetCap;
      placed.current = true;
    } else {
      // скролл уже сглажен Lenis → короткое демпфирование, анимация «прилипает» к скроллу
      const follow = inHero ? 0.35 : 0.12;
      easing.damp3(g.position, tPos.set(...k.pos), follow, dt);
      easing.dampE(g.rotation, tRot.set(...k.rot), follow, dt);
      easing.damp3(g.scale, s, follow, dt);
      // ручной тумблер на первом экране — мягко; по скроллу — почти без задержки
      easing.damp(live, 'vacuum', targetVac, inHero ? 0.6 : 0.12, dt);
      easing.damp(live, 'cap', targetCap, inHero ? 0.3 : 0.12, dt);
    }
    live.hero = k.hs;

    // живой индикатор сжатия в главе «Насос в работе»
    const pct = Math.round(live.vacuum * 50);
    if (pct !== lastPct.current && readouts.squeeze) {
      readouts.squeeze.textContent = pct === 0 ? '0%' : `−${pct}%`;
      lastPct.current = pct;
    }
  });

  return (
    <group ref={rig}>
      <PresentationControls
        enabled={dragEnabled && !reduced}
        snap
        speed={1.4}
        zoom={1}
        polar={[-0.2, 0.25]}
        azimuth={[-Infinity, Infinity]}
        damping={0.3}
        cursor={dragEnabled}
      >
        {/* Внешняя .glb больше не используется: анимация строится на процедурном меше */}
        <ProceduralBag lowPower={lowPower} />
      </PresentationControls>
    </group>
  );
}

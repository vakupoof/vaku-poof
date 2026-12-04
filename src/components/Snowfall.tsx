'use client';

import { useEffect, useRef } from 'react';
import { useNewYear } from '@/lib/useNewYear';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  a: number;
}

/**
 * Мягкий, заметный снегопад по всей странице: один фиксированный <canvas> на весь экран (не клики и не текст:
 * pointer-events: none, под шапкой и корзиной). Рисует только пока вкладка видна, выключен при prefers-reduced-motion.
 */
export function Snowfall() {
  const on = useNewYear();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!on) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = 0;

    const make = (initial: boolean): Flake => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -12,
      r: 1.6 + Math.random() * 2.4,
      vy: 22 + Math.random() * 34, // px/с
      sway: 10 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      a: 0.55 + Math.random() * 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.max(24, Math.round(w / 20))); // 390 px → 24, 1280 px → 64
      flakes = Array.from({ length: count }, () => make(true));
    };

    const frame = (t: number) => {
      raf = 0;
      if (document.hidden) return;
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt * 0.9;
        const x = f.x + Math.sin(f.phase) * f.sway;
        if (f.y > h + 12) Object.assign(f, make(false), { x: Math.random() * w });
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = 'rgba(80,100,130,0.42)'; // тонкий контур — снег виден и на светлом, и на тёмном фоне
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    const onVis = () => start();
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [on]);

  if (!on) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[45] h-full w-full" />;
}

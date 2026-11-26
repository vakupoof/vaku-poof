'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenis: Lenis | null = null;

/** Плавная прокрутка к секции (через Lenis, если он активен). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Lenis и ScrollTrigger работают на ОДНОМ цикле (gsap.ticker) — без второго rAF.
 * При prefers-reduced-motion Lenis и анимации появления отключаются.
 */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let tick: ((t: number) => void) | null = null;
    if (!reduced) {
      lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Появление блоков
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      // Раскрытие фото/видео: рамка «открывается», внутри лёгкий наезд (premium-эффект)
      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(7% 7% 7% 7% round 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            ease: 'power2.out',
            duration: 1.3,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        );
        const inner = el.querySelector<HTMLElement>('[data-clip-inner]');
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.12 },
            { scale: 1, ease: 'power2.out', duration: 1.6, scrollTrigger: { trigger: el, start: 'top 85%', once: true } },
          );
        }
      });

      // Параллакс: data-parallax="-8" двигает блок на −8% его высоты за время прохода экрана
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || '6');
        gsap.fromTo(
          el,
          { yPercent: -amount },
          { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
        );
      });

      // Счётчики: data-count="50" data-prefix="−" data-suffix="%"
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const to = parseFloat(el.dataset.count || '0');
        const prefix = el.dataset.prefix ?? '';
        const suffix = el.dataset.suffix ?? '';
        const state = { v: 0 };
        el.textContent = `${prefix}0${suffix}`;
        gsap.to(state, {
          v: to,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    });

    // после загрузки шрифтов/картинок пересчитываем позиции триггеров
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      ctx.revert();
      window.removeEventListener('load', refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}

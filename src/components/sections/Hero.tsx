'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LoopVideo } from '@/components/ui/LoopVideo';

/**
 * Hero: один чистый визуальный хук — зацикленное видео самого сжатия
 * (пухлая сумка → нажатие на насос → плоский блок ложится в чемодан)
 * и лаконичный акцент «−50% объёма». Всё остальное — ниже по странице.
 * При prefers-reduced-motion — сразу конечное состояние, видео без автозапуска.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const counter = el.querySelector<HTMLElement>('[data-hero-count]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (counter) counter.textContent = '−50%';
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero-word]', { yPercent: 110, duration: 1.1, stagger: 0.1 })
        .from('[data-hero-fade]', { y: 22, opacity: 0, duration: 0.9, stagger: 0.14 }, '-=0.7')
        .fromTo(
          '[data-hero-visual]',
          { clipPath: 'inset(8% 8% 8% 8% round 36px)', scale: 1.04, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 36px)', scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
          0.15,
        )
        .from('[data-hero-badge]', { y: 24, opacity: 0, duration: 0.9 }, 0.9);

      if (counter) {
        const s = { v: 0 };
        counter.textContent = '−0%';
        tl.to(
          s,
          {
            v: 50,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = `−${Math.round(s.v)}%`;
            },
          },
          1.0,
        );
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="hero-bg relative overflow-hidden pb-20 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[minmax(0,5.4fr)_minmax(0,6fr)] lg:gap-16">
        <div className="relative z-10">
          <h1 className="text-[clamp(2.7rem,5vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-hero-word className="block">
                Вдвое меньше.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-hero-word className="block text-ink/40">
                Одной кнопкой.
              </span>
            </span>
          </h1>
          <p data-hero-fade className="mt-6 max-w-[30ch] text-[17px] leading-relaxed text-ink/60 md:text-lg">
            Сумка со встроенным насосом для чемодана.
          </p>
          <a
            data-hero-fade
            href="#catalog"
            className="mt-9 inline-block rounded-full bg-ink px-8 py-4 text-[15px] font-medium text-paper transition-transform hover:scale-[1.03]"
          >
            Смотреть модели
          </a>
        </div>

        <div
          data-hero-visual
          className="relative mx-auto aspect-square w-full max-w-[640px] overflow-hidden rounded-[36px] bg-ink shadow-[0_50px_100px_-40px_rgba(14,14,15,0.55)] lg:mx-0 lg:ml-auto"
        >
          <LoopVideo
            name="model-s-hero-compress"
            label="Сумка Vaku Poof сжимается после нажатия кнопки насоса и ложится в чемодан"
            className="absolute inset-0 h-full w-full object-cover"
            priority
          />
          <div
            data-hero-badge
            className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 rounded-3xl bg-paper/90 px-5 py-4 backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:px-6"
          >
            <p className="flex items-baseline gap-3">
              <span data-hero-count className="text-5xl font-semibold leading-none tracking-[-0.05em] tabular-nums md:text-6xl">
                −50%
              </span>
              <span className="text-[15px] text-ink/60">объёма</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

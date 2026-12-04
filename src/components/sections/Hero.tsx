'use client';

import { useCallback, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LoopVideo } from '@/components/ui/LoopVideo';
import { Snowfall } from '@/components/Snowfall';

/**
 * Hero: понятный заголовок на 3 строки + один визуальный хук — зацикленное мини-обзор
 * Model M (падение надутой сумки → укладка вещей ×2,4 → нажатие на насос → сжатие) и значок «−50% объёма».
 * Всё остальное — ниже по странице. При prefers-reduced-motion — сразу конечное
 * состояние, видео без автозапуска.
 */
/** Окно сжатия в ролике (с): нажатие на насос ≈4,8 с, сумка сжата ≈8,4 с. */
const COMPRESS_FROM = 4.8;
const COMPRESS_TO = 8.4;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reducedRef = useRef(false);

  // Счётчик «−50%» идёт вместе с реальным сжатием сумки в видео и обнуляется на каждом цикле.
  const syncCounter = useCallback((t: number) => {
    const el = root.current?.querySelector<HTMLElement>('[data-hero-count]');
    if (!el || reducedRef.current) return;
    const k = Math.min(1, Math.max(0, (t - COMPRESS_FROM) / (COMPRESS_TO - COMPRESS_FROM)));
    const eased = 1 - Math.pow(1 - k, 2);
    el.textContent = `−${Math.round(eased * 50)}%`;
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const counter = el.querySelector<HTMLElement>('[data-hero-count]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reducedRef.current = true;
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

      if (counter) counter.textContent = '−0%';
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="hero-bg relative overflow-hidden pb-20 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[minmax(0,5.4fr)_minmax(0,6fr)] lg:gap-16">
        <div className="relative z-10">
          <h1 className="text-[clamp(2.6rem,4.9vw,5.2rem)] font-semibold leading-[0.97] tracking-[-0.045em]">
            {['До 50% места', 'в чемодане —'].map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <span data-hero-word className="block">
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-hero-word className="block text-ink/40">
                одной кнопкой
              </span>
            </span>
          </h1>
          <p data-hero-fade className="mt-6 max-w-[34ch] text-[17px] leading-relaxed text-ink/60 md:text-lg">
            Вакуумные сумки со встроенным насосом: Model&nbsp;S и Model&nbsp;M.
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
            name="model-m-hero-compress"
            label="Сумка Vaku Poof Model M сжимается после нажатия кнопки встроенного насоса"
            className="absolute inset-0 h-full w-full object-cover"
            priority
            onTime={syncCounter}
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
      {/* сезонный декор (src/config/season.ts): деликатный снегопад, сам выключается */}
      <Snowfall />
    </section>
  );
}

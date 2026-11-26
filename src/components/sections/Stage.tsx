'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroCanvas } from '@/components/scene/HeroCanvas';
import { BagControls } from '@/components/ui/BagControls';
import { LoopVideo } from '@/components/ui/LoopVideo';
import { HotspotLayer } from '@/components/ui/HotspotLayer';
import { scroll } from '@/lib/store';
import { readouts } from '@/lib/hotspot-registry';

/**
 * Первый экран + scroll storytelling.
 * Canvas «прилипает» (sticky), главы прокручиваются поверх него.
 * Каждая глава через ScrollTrigger двигает scroll.chapter (0…3) —
 * сцена читает его в useFrame и плавно меняет ракурс.
 */
export function Stage() {
  const stage = useRef<HTMLElement>(null);
  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = stage.current!;
    const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]', root);
    // Прогресс каждой главы хранится отдельно: при refresh/ресайзе ScrollTrigger
    // вызывает onUpdate у всех триггеров по очереди, поэтому «текущая глава»
    // считается по ВСЕМ прогрессам сразу, а не по последнему вызову.
    const progress = chapters.map(() => 0);
    const recompute = () => {
      let c = 0;
      for (let i = progress.length - 1; i >= 0; i--) {
        if (progress[i] > 0) {
          c = i + progress[i];
          break;
        }
      }
      scroll.chapter = c;
      // контролы первого экрана исчезают в начале первой главы
      if (controls.current) {
        const o = Math.max(0, 1 - (progress[0] ?? 0) * 2.2);
        controls.current.style.opacity = String(o);
        controls.current.style.pointerEvents = o < 0.2 ? 'none' : 'auto';
      }
    };
    const ctx = gsap.context(() => {
      chapters.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'center center',
          onUpdate: (self) => {
            progress[i] = self.progress;
            recompute();
          },
          onRefresh: (self) => {
            progress[i] = self.progress;
            recompute();
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" ref={stage} className="stage-bg relative">
      {/* Липкий слой с 3D */}
      <div className="sticky top-0 h-[100svh] w-full select-none overflow-hidden">
        <HeroCanvas stage={stage} />
        <HotspotLayer />
        <div
          ref={controls}
          className="absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom))] z-20 flex flex-col items-center gap-3 px-4"
        >
          <BagControls />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
            Тяните, чтобы повернуть · нажмите «+», чтобы узнать детали
          </p>
        </div>
      </div>

      {/* Главы поверх сцены */}
      <div className="pointer-events-none relative z-10 -mt-[100svh]">
        {/* 0. Первый экран */}
        <div className="mx-auto flex h-[100svh] max-w-[1400px] flex-col px-5 pt-24 md:px-10 md:pt-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/50">Vaku Poof · Model S · 20 л</p>
          <h1 className="mt-3 max-w-[13ch] md:max-w-[9ch] text-[clamp(2.4rem,6.4vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            Вакуум одной кнопкой
          </h1>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-ink/65 md:text-base">
            Сумка со встроенным электронасосом. Удерживайте кнопку 2&nbsp;секунды — и вещи занимают до&nbsp;50% меньше места.
          </p>
        </div>

        {/* 1. Насос в работе — длинная глава: скролл ведёт поворот и сжатие */}
        <Chapter side="left" index="01" kicker="Насос в работе" tall>
          <h2 className="chapter-title">Удерживайте 2&nbsp;секунды — дальше насос сам</h2>
          <p className="chapter-text hidden sm:block">
            Встроенный электронасос откачивает воздух, и сумка становится вдвое тоньше. Вмещает в&nbsp;2&nbsp;раза больше вещей.
          </p>
          <div className="mt-5 flex items-baseline justify-between rounded-xl bg-ink px-4 py-3 text-paper">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55">Сжатие</span>
            <span
              ref={(el) => {
                readouts.squeeze = el;
              }}
              className="font-mono text-2xl tabular-nums text-lime"
              aria-live="off"
            >
              0%
            </span>
          </div>
          <dl className="mt-3 hidden grid-cols-3 gap-3 sm:grid">
            <Stat v="−50%" l="объёма" />
            <Stat v="2×" l="больше вещей" />
            <Stat v="20" l="циклов от заряда" />
          </dl>
        </Chapter>

        {/* 2. Вода */}
        <Chapter side="right" index="02" kicker="Тест в воде">
          <h2 className="chapter-title">Вода остаётся снаружи</h2>
          <p className="chapter-text">
            Водонепроницаемый нейлон рипстоп и герметичная молния. Сумку можно облить — вещи внутри остаются сухими.
          </p>
          <div className="pointer-events-auto mt-6 overflow-hidden rounded-2xl bg-ink">
            <LoopVideo
              name="model-s-water-test"
              label="Тест: сумку Vaku Poof обливают водой"
              className="aspect-[16/10] w-full object-cover md:aspect-square"
            />
          </div>
        </Chapter>

        {/* 3. Чемодан */}
        <Chapter side="left" index="03" kicker="Укладка в чемодан">
          <h2 className="chapter-title">43 × 26 × 18 см и всего 200 г</h2>
          <p className="chapter-text">
            Сжатая сумка ложится на дно чемодана, а сверху остаётся место для косметички, фена и наушников.
          </p>
          <div className="pointer-events-auto mt-6 overflow-hidden rounded-2xl bg-ink">
            <LoopVideo
              name="model-s-suitcase"
              label="Сжатая сумка Vaku Poof в чемодане"
              className="aspect-[16/10] w-full object-cover md:aspect-square"
            />
          </div>
        </Chapter>
      </div>
    </section>
  );
}

function Chapter({
  side,
  index,
  kicker,
  tall,
  children,
}: {
  side: 'left' | 'right';
  index: string;
  kicker: string;
  /** Длинная глава: карточка «прилипает», пока скролл ведёт анимацию сумки */
  tall?: boolean;
  children: React.ReactNode;
}) {
  if (tall) {
    return (
      <div data-chapter className="relative mx-auto min-h-[240svh] max-w-[1400px] px-5 md:px-10">
        <div className="sticky top-[58svh] pt-[2svh] md:top-[14svh] md:pt-0">
          <div data-reveal className={`chapter-card w-full md:w-[min(440px,38vw)] ${side === 'right' ? 'md:ml-auto' : ''}`}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">
              {index} — {kicker}
            </p>
            {children}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div data-chapter className="mx-auto flex min-h-[130svh] max-w-[1400px] items-end px-5 pb-[8svh] md:items-center md:px-10 md:pb-0">
      <div
        data-reveal
        className={`chapter-card w-full md:w-[min(440px,38vw)] ${side === 'right' ? 'md:ml-auto' : ''}`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">
          {index} — {kicker}
        </p>
        {children}
      </div>
    </div>
  );
}

function Stat({ v, l }: { v: string; l: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-paper/70 p-3">
      <dt className="sr-only">{l}</dt>
      <dd className="text-2xl font-semibold tracking-tight md:text-3xl">{v}</dd>
      <dd className="mt-0.5 text-[12px] text-ink/55">{l}</dd>
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import { LoopVideo } from '@/components/ui/LoopVideo';

type Step = { n: string; title: string; video: string; label: string };

/** Пять шагов — на всех клипах одна и та же коричневая Model M (35 л) из одного видео. */
const STEPS: Step[] = [
  { n: '01', title: 'Откройте и положите вещи', video: 'model-m-step-1-fill', label: 'Вещи кладут в открытую сумку' },
  { n: '02', title: 'Плотно застегните молнию', video: 'model-m-step-2-zip', label: 'Герметичная молния застёгивается до упора' },
  { n: '03', title: 'Удерживайте кнопку насоса 2 секунды', video: 'model-m-step-3-pump', label: 'Нажатие кнопки встроенного насоса, сумка сжимается' },
  { n: '04', title: 'После сжатия закройте крышку', video: 'model-m-step-4-done', label: 'Сжатая сумка с закрытым клапаном' },
  { n: '05', title: 'Положите сжатую сумку в чемодан или рюкзак', video: 'model-m-step-5-pack', label: 'Сжатые коричневые сумки Vaku Poof Model M укладывают в чемодан' },
];

export function HowTo() {
  const trackRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // на телефоне шаги — горизонтальный snap-слайдер, индикатор «N из 5»
  const onScroll = () => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    setActive(Math.min(STEPS.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
  };
  const goTo = (i: number) => {
    const el = trackRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: i * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  return (
    <section id="how" className="bg-bone py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal>
          <p className="inline-block rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper">
            5 шагов
          </p>
          <h2 className="mt-5 max-w-[14ch] text-[clamp(2.8rem,7vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
            Как это работает
          </h2>
        </div>

        <ol
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-24 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden"
        >
          {STEPS.map((s, i) => (
            <li key={s.n} data-reveal className={`w-[78%] shrink-0 snap-center md:w-auto md:shrink ${i % 2 === 1 ? 'lg:mt-12' : ''}`}>
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-white">
                <LoopVideo name={s.video} label={s.label} className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur">
                  Model M · 35 л
                </span>
              </div>
              <div className="mt-5 flex gap-4">
                <span className="font-mono text-sm text-ink/40">{s.n}</span>
                <p className="text-lg font-medium leading-snug tracking-tight">{s.title}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex items-center justify-center gap-2 md:hidden" role="tablist" aria-label="Шаги">
          {STEPS.map((s, i) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Шаг ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${active === i ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
            />
          ))}
          <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
            {active + 1} из {STEPS.length}
          </span>
        </div>
      </div>
    </section>
  );
}

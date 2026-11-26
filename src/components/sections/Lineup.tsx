import { LoopVideo } from '@/components/ui/LoopVideo';

const MODELS = [
  {
    id: 'model-s',
    name: 'Model S',
    volume: '20 л',
    video: 'model-s-black-compress',
    label: 'Чёрная Vaku Poof Model S сжимается после нажатия кнопки насоса',
    text: 'Ручная кладь и небольшой чемодан.',
    colors: 'Black 20 · Khaki 20',
  },
  {
    id: 'model-m',
    name: 'Model M',
    volume: '35 л',
    video: 'model-m-in-suitcase',
    label: 'Сжатые сумки Vaku Poof Model M в чемодане',
    text: 'Для длинных поездок и большого чемодана.',
    colors: 'Black 35 · Grey 35 · Khaki 35',
  },
];

/** Полоса фактов под карточками: «до −50%» и компактные данные обеих моделей. */
const FACTS = [
  { name: 'Model S', rows: [['Объём', '20 л'], ['Вес', '200 г'], ['Размеры', '43 × 26 × 18 см']] },
  { name: 'Model M', rows: [['Объём', '35 л'], ['Вес', '250 г'], ['Размеры', '50 × 35 × 20 см']] },
];

/** «Два размера — одна технология»: обе модели в деле и компактная полоса фактов. */
export function Lineup() {
  return (
    <section id="lineup" className="bg-paper py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="text-center">
          <h2 className="mx-auto max-w-[16ch] text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Два размера — одна технология
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:mt-28 md:grid-cols-2 md:gap-10">
          {MODELS.map((m, i) => (
            <article key={m.id} data-reveal className={i === 1 ? 'md:mt-20' : ''}>
              <div data-clip className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ink">
                <div data-clip-inner className="absolute inset-0">
                  <LoopVideo name={m.video} label={m.label} className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] backdrop-blur">
                  {m.name} · {m.volume}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{m.name}</h3>
                <p className="mt-1 text-ink/55">{m.text}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">{m.colors}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Полоса фактов */}
        <div
          data-reveal
          className="mt-24 grid gap-px overflow-hidden rounded-[28px] bg-ink/10 ring-1 ring-ink/10 md:mt-32 md:grid-cols-[1.05fr_1fr_1fr]"
        >
          <div className="flex flex-col justify-center bg-ink px-7 py-8 text-paper md:px-9 md:py-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50">До</p>
            <p className="mt-1 flex items-baseline gap-3">
              <span
                data-count="50"
                data-prefix="−"
                data-suffix="%"
                className="text-[clamp(3rem,5.4vw,4.8rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums"
              >
                −50%
              </span>
              <span className="text-paper/60">объёма</span>
            </p>
          </div>
          {FACTS.map((f) => (
            <div key={f.name} className="bg-paper px-7 py-8 md:px-9 md:py-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">{f.name}</p>
              <dl className="mt-4 space-y-2.5">
                {f.rows.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink/50">{k}</dt>
                    <dd className="text-lg font-medium tracking-tight">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-16 text-center md:mt-20">
          <a
            href="#catalog"
            className="inline-block rounded-full border border-ink/20 px-8 py-4 text-[15px] transition-colors hover:bg-ink hover:text-paper"
          >
            Сравнить модели
          </a>
        </div>
      </div>
    </section>
  );
}

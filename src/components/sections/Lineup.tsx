import { LoopVideo } from '@/components/ui/LoopVideo';

const MODELS = [
  {
    id: 'model-s',
    name: 'Model S',
    volume: '20 л',
    video: 'model-s-hero-compress',
    label: 'Vaku Poof Model S сжимается и ложится в чемодан',
    text: 'Ручная кладь и небольшой чемодан.',
    facts: ['200 г', '43 × 26 × 18 см'],
    colors: 'Black 20 · Khaki 20',
  },
  {
    id: 'model-m',
    name: 'Model M',
    volume: '35 л',
    video: 'model-m-in-suitcase',
    label: 'Сжатые сумки Vaku Poof Model M в чемодане',
    text: 'Для длинных поездок и большого чемодана.',
    facts: ['50 × 35 × 20 см', '≈14 футболок'],
    colors: 'Black 35 · Grey 35 · Khaki 35',
  },
];

/** «Две модели в деле»: обе модели показаны в работе, коротко и без перегруза. */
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
              <div className="mt-6 flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{m.name}</h3>
                  <p className="mt-1 text-ink/55">{m.text}</p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">{m.colors}</p>
                </div>
                <ul className="text-right text-[15px] leading-relaxed text-ink/70">
                  <li className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                    {m.volume}
                  </li>
                  {m.facts.map((f) => (
                    <li key={f} className="mt-1">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-20 text-center md:mt-28">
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

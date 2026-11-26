import { LoopVideo } from '@/components/ui/LoopVideo';

const MODELS = [
  {
    id: 'model-s',
    name: 'Model S',
    volume: '20 л',
    video: 'model-s-black-compress',
    label: 'Чёрная Vaku Poof Model S сжимается после нажатия кнопки насоса',
    text: 'Ручная кладь и небольшой чемодан.',
    specs: '20 л · 200 г · 43×26×18 см',
    colors: 'Чёрный · Коричневый',
  },
  {
    id: 'model-m',
    name: 'Model M',
    volume: '35 л',
    video: 'model-m-in-suitcase',
    label: 'Сжатые сумки Vaku Poof Model M в чемодане',
    text: 'Для длинных поездок и большого чемодана.',
    specs: '35 л · 250 г · 50×35×20 см',
    colors: 'Чёрный · Серый · Коричневый',
  },
];

/** «Два размера — одна технология»: обе модели в деле и компактная габариты под каждым видео. */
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
                <p className="mt-2 font-mono text-[13px] tracking-[0.04em] text-ink md:text-[15px]">{m.specs}</p>
                <p className="mt-2 text-ink/55">{m.text}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">{m.colors}</p>
              </div>
            </article>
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

import { compareSpecs } from '@/data/products';
import { Picture } from '@/components/ui/Picture';

const MODELS = [
  {
    name: 'Model S',
    volume: '20 л',
    colors: 'Black 20 · Khaki 20',
    photo: {
      base: 'images/model-s/explore/model-s-black-explore',
      widths: [800, 1360] as [number, number],
      ratio: [4, 5] as [number, number],
      alt: 'Vaku Poof Model S, Black 20',
    },
  },
  {
    name: 'Model M',
    volume: '35 л',
    colors: 'Black 35 · Grey 35 · Khaki 35',
    photo: {
      base: 'images/model-m/khaki/model-m-khaki-01',
      widths: [800, 1120] as [number, number],
      ratio: [4, 5] as [number, number],
      alt: 'Vaku Poof Model M, Khaki 35',
    },
  },
];

/** Сравнение Model S и Model M в две колонки; различающиеся параметры выделены акцентом. */
export function Specs() {
  return (
    <section id="specs" className="bg-paper py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Технический паспорт</p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Сравнение моделей
          </h2>
        </div>

        <div className="mt-14 md:mt-20">
          {/* Фото и названия моделей */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] md:gap-8">
            <div className="hidden md:block" aria-hidden />
            {MODELS.map((m) => (
              <div key={m.name} data-reveal>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_-40px_rgba(14,14,15,0.4)]">
                  <Picture
                    base={m.photo.base}
                    widths={m.photo.widths}
                    ratio={m.photo.ratio}
                    alt={m.photo.alt}
                    sizes="(min-width: 768px) 30vw, 46vw"
                    fill
                    imgClassName="scale-[1.06]"
                  />
                </div>
                <h3 className="mt-5 text-xl font-medium tracking-tight md:text-2xl">
                  {m.name} <span className="text-ink/45">· {m.volume}</span>
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40 md:text-[11px]">{m.colors}</p>
              </div>
            ))}
          </div>

          {/* Таблица сравнения */}
          <dl data-reveal className="mt-12 divide-y divide-ink/10 border-y border-ink/10 md:mt-16">
            {compareSpecs.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-2 gap-x-4 gap-y-2 py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] md:gap-x-8"
              >
                <dt className="col-span-2 text-[13px] text-ink/50 md:col-span-1 md:text-[15px]">{row.label}</dt>
                {[row.s, row.m].map((v, i) => (
                  <dd
                    key={i}
                    className={
                      row.differs
                        ? 'text-[clamp(1.15rem,2vw,1.6rem)] font-semibold tracking-tight'
                        : 'text-[15px] font-medium leading-snug md:text-base'
                    }
                  >
                    {row.differs ? <span className="rounded-lg bg-lime px-2.5 py-0.5">{v}</span> : v}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          <p className="mt-5 flex items-center gap-2 text-[13px] text-ink/45">
            <span aria-hidden className="inline-block h-3 w-3 rounded bg-lime" />
            Выделены параметры, которыми модели отличаются
          </p>
        </div>
      </div>
    </section>
  );
}

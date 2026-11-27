import { compareSpecs, suitcaseFit, SUITCASES } from '@/data/products';
import { asset } from '@/lib/asset';

const MODELS = [
  {
    name: 'Model S',
    volume: '16 л',
    colors: 'Чёрный · Коричневый',
    img: 'images/cutout/model-s-black-front',
    alt: 'Vaku Poof Model S, чёрная, вид спереди',
    // Model S (16 л) визуально ≈16% меньше Model M (27 л): линейный масштаб (16/27)^(1/3) ≈ 0,84 — высота 79% против 94% кадра
    imgCls: 'max-h-[79%] max-w-[78%]',
    shadowCls: 'left-[19%] right-[19%]',
  },
  {
    name: 'Model M',
    volume: '27 л',
    colors: 'Чёрный · Серый · Коричневый',
    img: 'images/cutout/model-m-khaki-front',
    alt: 'Vaku Poof Model M, коричневая, вид спереди',
    imgCls: 'max-h-[94%] max-w-[92%]',
    shadowCls: 'left-[12%] right-[12%]',
  },
];

/** Мини-иконка чемодана; высота растёт от S к XL. */
function SuitcaseIcon({ level, muted }: { level: number; muted?: boolean }) {
  const h = ['h-6', 'h-7', 'h-8', 'h-9'][level];
  return (
    <svg
      viewBox="0 0 20 26"
      className={`${h} w-auto ${muted ? 'text-ink/25' : 'text-ink'}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 5V3.500A1.500 1.500 0 0 1 8.500 2h3A1.500 1.500 0 0 1 13 3.500V5" />
      <rect x="2.500" y="5" width="15" height="17" rx="3" strokeDasharray={muted ? '2 2.500' : undefined} />
      <path d="M7.500 9v9M12.500 9v9" opacity={muted ? 0.5 : 1} />
      <path d="M6 22.500v1.200M14 22.500v1.200" />
    </svg>
  );
}

function SuitcaseRow({ values, model }: { values: (string | null)[]; model: string }) {
  return (
    <dd className="grid grid-cols-2 gap-1.5 md:gap-2 xl:grid-cols-4">
      {SUITCASES.map(({ size, dims }, i) => {
        const v = values[i];
        return (
          <div
            key={size}
            title={`Чемодан ${size} (${dims} см): ${v ?? 'не влезет'} (${model})`}
            className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center ${v ? 'border-ink/12 bg-white/60' : 'border-dashed border-ink/12'}`}
          >
            <span className="flex h-9 items-end justify-center">
              <SuitcaseIcon level={i} muted={!v} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={`block font-mono text-[11px] ${v ? 'text-ink/50' : 'text-ink/30'}`}>{size}</span>
              <span className="block whitespace-nowrap font-mono text-[9.5px] text-ink/35">{dims}</span>
              <span className={`block whitespace-nowrap text-[13px] font-medium ${v ? '' : 'text-ink/35'}`}>{v ?? 'не влезет'}</span>
            </span>
          </div>
        );
      })}
    </dd>
  );
}

/** Сравнение Model S и Model M: только отличающиеся параметры, спокойный единый стиль. */
export function Specs() {
  return (
    <section id="specs" className="bg-paper py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Сравнение характеристик S и M</p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Модели
          </h2>
        </div>

        <div className="mt-14 md:mt-20">
          {/* Фото и названия моделей */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] md:gap-8">
            <div className="hidden md:block" aria-hidden />
            {MODELS.map((m) => (
              <div key={m.name} data-reveal>
                {/* вырезанная сумка на фоне сайта; мягкая тень вместо белой подложки */}
                <div className="relative flex aspect-[4/5] items-end justify-center">
                  <div aria-hidden className={`absolute bottom-[3%] ${m.shadowCls} h-[6%] rounded-[50%] bg-ink/20 blur-xl`} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(`${m.img}-1000.webp`)}
                    srcSet={`${asset(`${m.img}-600.webp`)} 600w, ${asset(`${m.img}-1000.webp`)} 1000w`}
                    sizes="(min-width: 768px) 30vw, 46vw"
                    alt={m.alt}
                    loading="lazy"
                    className={`relative w-auto object-contain ${m.imgCls}`}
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
                  <dd key={i} className="text-[15px] font-medium leading-snug md:text-lg">
                    {v}
                  </dd>
                ))}
              </div>
            ))}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] md:gap-x-8">
              <dt className="col-span-2 text-[13px] text-ink/50 md:col-span-1 md:text-[15px]">{suitcaseFit.label}
                <span className="mt-1 block text-[11px] text-ink/35 md:text-[12px]">размеры чемоданов, см (Д×Ш×В)</span>
              </dt>
              <SuitcaseRow values={suitcaseFit.s} model="Model S" />
              <SuitcaseRow values={suitcaseFit.m} model="Model M" />
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

import { compareSpecs } from '@/data/products';
import { BaggagePicker } from '@/components/sections/BaggagePicker';
import { asset } from '@/lib/asset';

const MODELS = [
  {
    name: 'Model S',
    volume: '20 л',
    colors: 'Чёрный · Коричневый',
    img: 'images/cutout/model-s-black-front',
    alt: 'Vaku Poof Model S, чёрная, вид спереди',
    // Model S (20 л) визуально ≈17% меньше Model M (35 л): линейный масштаб (20/35)^(1/3) ≈ 0,83 — высота 78% против 94% кадра
    imgCls: 'max-h-[78%] max-w-[77%]',
    shadowCls: 'left-[19%] right-[19%]',
  },
  {
    name: 'Model M',
    volume: '35 л',
    colors: 'Чёрный · Серый · Коричневый',
    img: 'images/cutout/model-m-khaki-front',
    alt: 'Vaku Poof Model M, коричневая, вид спереди',
    imgCls: 'max-h-[94%] max-w-[92%]',
    shadowCls: 'left-[12%] right-[12%]',
  },
];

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
          </dl>

          <BaggagePicker />
        </div>
      </div>
    </section>
  );
}

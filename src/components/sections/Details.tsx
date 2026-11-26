import { Picture } from '@/components/ui/Picture';

const FACTS = [
  { k: 'Кнопка', v: 'Удерживайте 2 секунды (Press for 2s) — насос включится, нажмите ещё раз — остановится' },
  { k: 'Зарядка', v: 'USB Type-C от любого powerbank, кабель Type-C в комплекте' },
  { k: 'Индикатор', v: 'Световой индикатор горит во время зарядки' },
  { k: 'Аккумулятор', v: '1000 мАч / 3,7 Вт·ч — разрешён в ручную кладь' },
  { k: 'Автономность', v: 'До 20 использований от одного заряда' },
];

/** Только встроенный электронасос: кнопка, зарядка, индикатор, аккумулятор, ресурс. */
export function Details() {
  return (
    <section id="details" className="bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div data-clip className="relative aspect-[3/2] overflow-hidden rounded-[28px] bg-white/[0.04] ring-1 ring-white/10">
          <div data-clip-inner className="absolute inset-0">
            <Picture
              base="images/model-s/black/model-s-black-pump-01"
              alt="Встроенный электронасос Vaku Poof: кнопка и порт USB Type-C под крышкой"
              sizes="(min-width: 1024px) 55vw, 92vw"
              fill
            />
          </div>
        </div>

        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/45">Насос</p>
          <h2 className="mt-3 max-w-[12ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Встроенный электронасос
          </h2>
          <p className="mt-5 max-w-[44ch] text-paper/60">
            Никаких внешних насосов и пылесосов: всё для сжатия уже встроено в сумку.
          </p>
          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {FACTS.map((f) => (
              <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 sm:pt-1">{f.k}</dt>
                <dd className="text-[15px] leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

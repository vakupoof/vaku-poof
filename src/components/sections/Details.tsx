import { Picture } from '@/components/ui/Picture';

const FACTS = [
  { k: 'Кнопка', v: 'Удерживайте 2 секунды (Press for 2s) — насос включится, нажмите ещё раз — остановится' },
  { k: 'Зарядка', v: 'USB Type-C от любого powerbank, кабель Type-C в комплекте' },
  { k: 'Индикатор', v: 'Световой индикатор горит во время зарядки' },
  { k: 'Аккумулятор', v: '1000 мАч / 3,7 Вт·ч — разрешён в ручную кладь' },
  { k: 'Автономность', v: 'До 20 использований от одного заряда' },
];

const I = 'h-6 w-6 text-lime';
const MINI: { icon: React.ReactNode; big: string; small: string }[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className={I} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="8" width="16" height="9" rx="2" />
        <path d="M21 11v3M7 11v3M11 11v3" />
      </svg>
    ),
    big: '1000 мАч',
    small: '3,7 Вт·ч · в ручную кладь',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className={I} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="9" width="18" height="6" rx="3" />
        <path d="M8 12h8" />
      </svg>
    ),
    big: 'USB Type-C',
    small: 'кабель в комплекте',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className={I} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4" />
      </svg>
    ),
    big: 'До 20 циклов',
    small: 'на одном заряде',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className={I} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 3h6" />
      </svg>
    ),
    big: 'Старт 2 сек',
    small: 'удержать кнопку',
  },
];

/** Только встроенный электронасос: кнопка, зарядка, индикатор, аккумулятор, ресурс. */
export function Details() {
  return (
    <section id="pump" className="bg-ink py-24 text-paper md:py-36">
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
          <div className="mt-6 grid grid-cols-2 gap-2.5 md:hidden">
            {MINI.map((m) => (
              <div key={m.big} className="rounded-2xl bg-white/[0.05] p-3.5 ring-1 ring-white/10">
                {m.icon}
                <p className="mt-2 text-[17px] font-semibold leading-tight tracking-tight">{m.big}</p>
                <p className="mt-1 text-[11px] leading-snug text-paper/50">{m.small}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 hidden max-w-[44ch] text-paper/60 md:block">
            Никаких внешних насосов и пылесосов: всё для сжатия уже встроено в сумку.
          </p>
          <dl className="mt-8 hidden divide-y divide-white/10 border-y border-white/10 md:block">
            {FACTS.map((f) => (
              <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 sm:pt-1">{f.k}</dt>
                <dd className="text-[15px] leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 flex items-start gap-3 rounded-2xl bg-white/[0.05] p-4 text-[13px] leading-snug text-paper/65 ring-1 ring-white/10 md:mt-6 md:text-[14px]">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-lime" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M10.500 13.500 3 11l1-1.500 8 1L17 5.500a1.800 1.800 0 0 1 2.500 2.500l-5 5 1 8L14 22l-2.500-7.500Z" />
            </svg>
            <span>
              <b className="font-medium text-paper">Аккумулятор 3,7 Вт·ч проходит в ручную кладь любой авиакомпании (лимит до 100 Вт·ч).</b>{' '}
              При сдаче в багаж ориентируйтесь на правила вашего перевозчика.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

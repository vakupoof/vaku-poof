import { HeaderScroll } from '@/components/HeaderScroll';
import { CartButton } from '@/components/cart/CartButton';
import { NewYearHat } from '@/components/NewYearHat';
import { asset } from '@/lib/asset';

export type SiteSection = 'bags' | 'pouf';

const NAV: Record<SiteSection, { href: string; label: string }[]> = {
  bags: [
    { href: '#how', label: 'Как работает' },
    { href: '#specs', label: 'Модели' },
    { href: '#catalog', label: 'Цены' },
    { href: '#details', label: 'Детали' },
    { href: '#delivery', label: 'Доставка' },
    { href: '#contacts', label: 'Контакты' },
  ],
  pouf: [
    { href: '#buy', label: 'Цены и модели' },
    { href: '#benefits', label: 'Преимущества' },
    { href: '#faq', label: 'Вопросы' },
    { href: '#delivery', label: 'Доставка' },
    { href: '#contacts', label: 'Контакты' },
  ],
};

/** Телефон (< md): вторая тонкая строка навигации под шапкой. */
const MOBILE_NAV: Record<SiteSection, { href: string; label: string }[]> = {
  bags: [
    { href: '#specs', label: 'Модели' },
    { href: '#catalog', label: 'Цены' },
    { href: '#details', label: 'Детали' },
    { href: '#delivery', label: 'Доставка' },
    { href: '#contacts', label: 'Контакты' },
  ],
  pouf: [
    { href: '#buy', label: 'Цены и модели' },
    { href: '#benefits', label: 'Преимущества' },
    { href: '#faq', label: 'Вопросы' },
    { href: '#delivery', label: 'Доставка' },
    { href: '#contacts', label: 'Контакты' },
  ],
};

/** Переключатель разделов: лежит в слое вне mix-blend шапки, чтобы активный пункт не инвертировался. */
function SectionSwitch({ active }: { active: SiteSection }) {
  const item = (on: boolean) =>
    `flex h-7 items-center rounded-full px-2 text-[12px] font-medium leading-none transition-colors sm:px-2.5 md:h-8 md:px-3.5 md:text-[13px] ${
      on ? 'bg-black text-white' : 'text-black/65 hover:text-black'
    }`;
  return (
    <nav aria-label="Разделы сайта" className="pointer-events-auto flex shrink-0 items-center rounded-full bg-white/90 p-0.5 shadow-sm ring-1 ring-black/15">
      <a href={asset('')} aria-current={active === 'bags' ? 'page' : undefined} aria-label="Вакуумные сумки" className={item(active === 'bags')}>
        <span className="xl:hidden">Сумки</span>
        <span className="hidden xl:inline">Вакуумные сумки</span>
      </a>
      <a href={asset('pouf/')} aria-current={active === 'pouf' ? 'page' : undefined} className={item(active === 'pouf')}>
        Пуфы
      </a>
    </nav>
  );
}

export function Header({ active = 'bags' }: { active?: SiteSection }) {
  return (
    <>
    <HeaderScroll />
    <header className="site-hdr pointer-events-none fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#hero" className="pointer-events-auto relative text-[17px] font-semibold tracking-[-0.02em]">
          Vaku&nbsp;Poof
        </a>
        <nav aria-label="Основное меню" className="pointer-events-auto ml-auto mr-6 hidden gap-5 text-sm lg:flex xl:gap-8">
          {NAV[active].map((n) => (
            <a key={n.href} href={n.href} className="opacity-80 transition-opacity hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>
        <CartButton />
      </div>
    </header>
      {/*
        Instagram — отдельный слой вне mix-blend шапки (иначе градиент инвертируется).
        Внутри — тот же flex-ряд, что и в шапке: невидимая копия надписи задаёт её ширину,
        значок стоит правее через gap и не может её перекрыть, без абсолютных координат.
      */}
      <div className="site-hdr pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex min-h-9 max-w-[1400px] items-center gap-2.5 px-5 py-5 sm:gap-3 md:gap-4 md:px-10">
          <span aria-hidden className="invisible relative text-[17px] font-semibold tracking-[-0.02em]">
            Vaku&nbsp;Poof
            <NewYearHat />
          </span>
          <a
            href="https://instagram.com/vaku_poof"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @vaku_poof"
            title="@vaku_poof"
            className="pointer-events-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-black/15 transition-transform hover:scale-110"
          >
        <svg viewBox="0 0 40 40" className="h-[22px] w-[22px]" aria-hidden>
          <defs>
            <linearGradient id="hdr-ig-grad" x1="4" y1="38" x2="36" y2="2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fdc468" />
              <stop offset="0.35" stopColor="#f0533d" />
              <stop offset="0.7" stopColor="#c2288f" />
              <stop offset="1" stopColor="#6a4ad8" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#hdr-ig-grad)" />
          <rect x="10.5" y="10.5" width="19" height="19" rx="5.5" fill="none" stroke="#fff" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="4.5" fill="none" stroke="#fff" strokeWidth="2.4" />
          <circle cx="25.8" cy="14.2" r="1.4" fill="#fff" />
        </svg>
          </a>
          <SectionSwitch active={active} />
        </div>
        <nav aria-label="Разделы страницы" className="no-scrollbar pointer-events-auto -mt-3 flex gap-1.5 overflow-x-auto scroll-smooth px-5 pb-2 md:hidden">
          {MOBILE_NAV[active].map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="flex h-7 shrink-0 items-center whitespace-nowrap rounded-full bg-white/90 px-2.5 text-[12px] font-medium leading-none text-black/75 shadow-sm ring-1 ring-black/15 backdrop-blur-md transition-colors active:bg-black active:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

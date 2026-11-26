import { CartButton } from '@/components/cart/CartButton';

const NAV = [
  { href: '#how', label: 'Как работает' },
  { href: '#specs', label: 'Модели' },
  { href: '#catalog', label: 'Цены' },
  { href: '#details', label: 'Детали' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  return (
    <>
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#hero" className="pointer-events-auto text-[17px] font-semibold tracking-[-0.02em]">
          Vaku&nbsp;Poof
        </a>
        <nav aria-label="Основное меню" className="pointer-events-auto hidden gap-8 text-sm md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="opacity-80 transition-opacity hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>
        <CartButton />
      </div>
    </header>
      {/* Instagram — отдельный слой вне mix-blend шапки, чтобы градиент не инвертировался */}
      <a
        href="https://instagram.com/vaku_poof"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram @vaku_poof"
        title="@vaku_poof"
        className="fixed left-[calc(1.25rem+6.25rem)] top-[22px] z-50 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-black/15 transition-transform hover:scale-110 md:left-[calc(2.5rem+6.25rem)]"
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
    </>
  );
}

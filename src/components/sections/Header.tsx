const NAV = [
  { href: '#tech', label: 'Технология' },
  { href: '#details', label: 'Детали' },
  { href: '#catalog', label: 'Модели' },
  { href: '#specs', label: 'Характеристики' },
];

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#tech" className="pointer-events-auto text-[17px] font-semibold tracking-[-0.02em]">
          Vaku&nbsp;Poof
        </a>
        <nav aria-label="Основное меню" className="pointer-events-auto hidden gap-8 text-sm md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="opacity-80 transition-opacity hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#catalog" className="pointer-events-auto font-mono text-[12px] uppercase tracking-[0.15em]">
          Каталог →
        </a>
      </div>
    </header>
  );
}

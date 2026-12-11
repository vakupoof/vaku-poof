'use client';

import { useNewYear } from '@/lib/useNewYear';

/** Гирлянда из «провисов» по 120 px: два изгиба на шаг, кривая — квадратичная Безье (0,3)–(30,24)–(60,3). */
const STEP = 120;
const SWAGS = 20; // 2400 px — хватает для широких экранов
const curveY = (x: number) => {
  const t = (x % 60) / 60;
  return 3 * ((1 - t) ** 2 + t ** 2) + 48 * t * (1 - t);
};
const NEEDLES = Array.from({ length: 12 }, (_, i) => 5 + i * 10);
const BULBS: [number, string][] = [
  [15, '#ff4d5e'],
  [45, '#ffd166'],
  [75, '#ffffff'],
  [105, '#ff4d5e'],
];

function Garland() {
  return (
    <svg viewBox={`0 0 ${SWAGS * STEP} 22`} preserveAspectRatio="xMinYMin slice" className="pointer-events-none block h-[22px] w-full" aria-hidden>
      {Array.from({ length: SWAGS }, (_, i) => (
        <g key={i} transform={`translate(${i * STEP} 0)`}>
          <path d="M0 3Q30 24 60 3Q90 24 120 3" fill="none" stroke="#2c6a4b" strokeWidth="3.200" strokeLinecap="round" />
          {NEEDLES.map((x) => {
            const y = curveY(x);
            return <path key={x} d={`M${x} ${y}l-2.600 5.200M${x} ${y}l2.600 5.200`} stroke="#3f8a63" strokeWidth="1.400" strokeLinecap="round" />;
          })}
          {BULBS.map(([x, c], k) => {
            const y = curveY(x);
            return (
              <g key={x}>
                <rect x={x - 1.200} y={y + 1} width="2.400" height="3" rx=".6" fill="#2c6a4b" />
                <circle className="ny-bulb" cx={x} cy={y + 6.200} r="3.200" fill={c} style={{ animationDelay: `${((i * 3 + k) % 7) * 0.4}s` }} />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/**
 * Праздничная лента под шапкой (прокручивается вместе со страницей, меню не перекрывает) + хвойная гирлянда
 * с мягко мерцающими огоньками. Ссылка ведёт к ценам.
 */
export function NewYearBar({ href = '#catalog', goods = 'сумок' }: { href?: string; goods?: string }) {
  const on = useNewYear();
  if (!on) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[104px] z-40 md:top-[60px]">
      <a
        href={href}
        className="pointer-events-auto flex h-[28px] items-center justify-center gap-2 bg-[#c8102e] px-3 text-[12px] font-medium tracking-[0.01em] text-white shadow-[0_2px_8px_rgba(120,10,25,0.25)] md:text-[13px]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3.500" y="9" width="17" height="11" rx="1.500" />
          <path d="M3.500 13h17M12 9v11M12 9C10 4.500 6 5 7 7.500 7.600 9 10 9 12 9ZM12 9c2-4.500 6-4 5-1.500-.6 1.500-3 1.500-5 1.500Z" />
        </svg>
        <span className="md:hidden">Новогоднее предложение: −5% от 2 {goods}</span>
        <span className="hidden md:inline">Новогоднее предложение: −5% при покупке от 2 {goods}</span>
      </a>
      <Garland />
    </div>
  );
}

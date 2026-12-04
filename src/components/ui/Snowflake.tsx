/** Изящная снежинка (6 лучей), цвет — currentColor. Локальный SVG. */
export function Snowflake({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2.500v19M3.800 7.250l16.400 9.500M3.800 16.750l16.400-9.500" />
      <path d="M9.500 4.500 12 6.800l2.500-2.300M9.500 19.500 12 17.200l2.500 2.300M5 9.600l3.300-.2-.8-3.200M19 14.400l-3.300.2.8 3.200M5 14.400l3.300.2-.8 3.200M19 9.600l-3.300-.2.8-3.200" />
    </svg>
  );
}

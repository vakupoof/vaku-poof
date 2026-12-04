/** Шапочка Деда Мороза: красный колпак с белой опушкой и помпоном. Локальный SVG. */
export function SantaHat({ className = 'h-6 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 32" className={className} aria-hidden>
      {/* колпак */}
      <path d="M5 25C5 14 11 6 21 4.500c3-.5 5.500 1.500 4.200 4.200C21.500 9.500 21 15 22 25Z" fill="#d62839" />
      {/* тень складки */}
      <path d="M13 25C12.500 17 15 11 19.500 7.500 16 12 16.500 18 17.500 25Z" fill="#a5121f" opacity=".55" />
      {/* блик */}
      <path d="M9 22C9.500 16 12 11.500 15.500 9" stroke="#ff7a86" strokeWidth="1.600" strokeLinecap="round" fill="none" opacity=".7" />
      {/* опушка */}
      <rect x="2" y="22" width="26" height="8" rx="4" fill="#fff" />
      <rect x="2" y="22" width="26" height="8" rx="4" fill="none" stroke="#e4e6ea" strokeWidth=".8" />
      {/* помпон */}
      <circle cx="26.500" cy="6.500" r="4" fill="#fff" />
      <circle cx="26.500" cy="6.500" r="4" fill="none" stroke="#e4e6ea" strokeWidth=".8" />
    </svg>
  );
}

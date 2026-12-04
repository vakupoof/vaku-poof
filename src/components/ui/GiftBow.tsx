/** Красный подарочный бант с лентами. Локальный SVG. */
export function GiftBow({ className = 'h-12 w-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={className} aria-hidden>
      {/* ленты */}
      <path d="M29 27 20 50l10-5 3-14Z" fill="#b3101f" />
      <path d="M35 27 44 50l-10-5-3-14Z" fill="#b3101f" />
      {/* петли */}
      <path d="M32 26C22 5 4 7 6 21c2 12 20 9 26 5Z" fill="#d62839" />
      <path d="M32 26C42 5 60 7 58 21c-2 12-20 9-26 5Z" fill="#d62839" />
      {/* складки и блики */}
      <path d="M31 25C23 13 14 12 11 17 20 17 26 21 31 25Z" fill="#a5121f" opacity=".5" />
      <path d="M33 25C41 13 50 12 53 17 44 17 38 21 33 25Z" fill="#a5121f" opacity=".5" />
      <path d="M12 20C14 14 20 13 25 17" stroke="#ff7a86" strokeWidth="1.500" strokeLinecap="round" fill="none" opacity=".8" />
      <path d="M52 20C50 14 44 13 39 17" stroke="#ff7a86" strokeWidth="1.500" strokeLinecap="round" fill="none" opacity=".8" />
      {/* узел */}
      <ellipse cx="32" cy="26" rx="6" ry="5.500" fill="#e63a4b" />
      <ellipse cx="30.500" cy="24.500" rx="2.200" ry="1.600" fill="#ff9aa4" opacity=".8" />
    </svg>
  );
}

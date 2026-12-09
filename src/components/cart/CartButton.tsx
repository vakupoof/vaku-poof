'use client';

import { useCart, setCartOpen, rub } from '@/lib/cart';

export function CartButton() {
  const { count, total } = useCart();
  const filled = count > 0;
  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      aria-label={filled ? `Корзина: ${count} шт., к оплате ${rub(total)}` : 'Корзина'}
      className={`pointer-events-auto flex items-center gap-2 rounded-full transition-colors ${
        filled ? 'bg-white py-1.5 pl-2.5 pr-3 text-black ring-1 ring-white sm:pl-3 sm:pr-3.5' : 'h-9 w-9 justify-center'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-[20px] w-[20px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      {filled && (
        <span className="whitespace-nowrap font-mono text-[13px] font-semibold leading-none tabular-nums">
          {count}
          <span className="hidden sm:inline"> · {rub(total)}</span>
        </span>
      )}
    </button>
  );
}

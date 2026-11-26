'use client';

import { useEffect } from 'react';

/**
 * Только телефон (CSS в globals.css): шапка уезжает вверх при прокрутке вниз и возвращается при прокрутке вверх,
 * чтобы логотип с mix-blend не перекрывал заголовки секций (белое на белом «съедало» буквы).
 */
export function HeaderScroll() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) root.removeAttribute('data-hdr');
      else if (y > last + 4) root.setAttribute('data-hdr', 'hidden');
      else if (y < last - 4) root.removeAttribute('data-hdr');
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      root.removeAttribute('data-hdr');
    };
  }, []);
  return null;
}

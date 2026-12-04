'use client';

import { SantaHat } from '@/components/ui/SantaHat';
import { useNewYear } from '@/lib/useNewYear';

/**
 * Шапочка Деда Мороза на уголке логотипа. Рисуется поверх невидимой копии надписи во втором (не смешиваемом) слое шапки,
 * поэтому красный цвет не инвертируется; ширину надписи не меняет.
 */
export function NewYearHat() {
  const on = useNewYear();
  if (!on) return null;
  return <SantaHat className="visible pointer-events-none absolute -left-2 -top-[15px] h-[25px] w-[28px] -rotate-[16deg]" />;
}

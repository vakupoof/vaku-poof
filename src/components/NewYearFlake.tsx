'use client';

import { Snowflake } from '@/components/ui/Snowflake';
import { useNewYear } from '@/lib/useNewYear';

/** Миниатюрная снежинка у логотипа в шапке (не меняет ширину надписи — позиционируется поверх). */
export function NewYearFlake() {
  const on = useNewYear();
  if (!on) return null;
  return <Snowflake className="pointer-events-none absolute -right-2.5 -top-2.5 h-3 w-3 opacity-90" />;
}

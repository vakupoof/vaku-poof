'use client';

import { useEffect, useState } from 'react';
import { isNewYearActive } from '@/config/season';

/**
 * Включён ли новогодний декор. На сервере и при первой отрисовке — false (статический экспорт без рассинхрона гидратации),
 * после монтирования проверяется флаг и дата из src/config/season.ts.
 */
export function useNewYear(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isNewYearActive()), []);
  return on;
}

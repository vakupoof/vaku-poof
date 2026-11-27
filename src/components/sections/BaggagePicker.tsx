'use client';

import { useState } from 'react';
import { scrollToId } from '@/components/SmoothScroll';

type Option = { id: string; label: string; dims?: string; rec: React.ReactNode };

/** Рекомендации владельца: сколько и каких сумок брать под багаж. */
const OPTIONS: Option[] = [
  {
    id: 'backpack',
    label: 'Рюкзак',
    rec: (
      <>
        Идеально <b>1 × Model S (16 л)</b> — компактно ляжет внутрь, останется место под мелочи.
      </>
    ),
  },
  {
    id: 's',
    label: 'Чемодан S',
    dims: '55×40×20 см',
    rec: (
      <>
        Оптимально <b>1 × Model S (16 л)</b> (также войдёт 1 × Model M, если внутри нет жёстких перегородок).
      </>
    ),
  },
  {
    id: 'm',
    label: 'Чемодан M',
    dims: '65×45×26 см',
    rec: (
      <>
        Лучший выбор — <b>2 × Model S (16 л)</b> или <b>1 × Model M + 1 × Model S</b>. Сработает скидка <b>−5%</b>!
      </>
    ),
  },
  {
    id: 'l',
    label: 'Чемодан L',
    dims: '75×50×30 см',
    rec: (
      <>
        Рекомендуем <b>2 × Model M (27 л)</b> — идеально лягут в две половинки чемодана. Скидка <b>−5%</b>!
      </>
    ),
  },
  {
    id: 'xl',
    label: 'Чемодан XL',
    dims: '80×55×32 см',
    rec: (
      <>
        Берите <b>3 × Model M (27 л)</b> или <b>2 × Model M + 1 × Model S</b> — максимальный порядок и скидка <b>−5%</b>!
      </>
    ),
  },
];

/** Интерактивный подборщик под таблицей «Модели». */
export function BaggagePicker() {
  const [id, setId] = useState('m');
  const current = OPTIONS.find((o) => o.id === id) ?? OPTIONS[2];

  return (
    <div className="mt-10 md:mt-14">
      <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
        Какой у вас багаж? <span className="text-ink/45">Подберём размер</span>
      </h3>

      <div role="radiogroup" aria-label="Какой у вас багаж" className="mt-5 flex flex-wrap gap-2">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={id === o.id}
            onClick={() => setId(o.id)}
            className="rounded-2xl border border-ink/15 px-4 py-2 text-left transition-colors hover:border-ink/40 aria-checked:border-ink aria-checked:bg-ink aria-checked:text-paper"
          >
            <span className="block text-[14px] font-medium leading-tight">{o.label}</span>
            {o.dims && <span className="mt-0.5 block font-mono text-[10px] opacity-55">{o.dims}</span>}
          </button>
        ))}
      </div>

      <div
        key={current.id}
        role="status"
        aria-live="polite"
        className="pick-in mt-4 flex flex-col gap-4 rounded-3xl bg-white p-5 md:flex-row md:items-center md:justify-between md:p-6"
      >
        <p className="max-w-[56ch] text-[16px] leading-snug md:text-[18px] [&_b]:font-semibold">{current.rec}</p>
        <button
          type="button"
          onClick={() => scrollToId('catalog')}
          className="shrink-0 self-start rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-transform hover:scale-[1.03] md:self-auto"
        >
          Выбрать цвет и заказать ↓
        </button>
      </div>
    </div>
  );
}

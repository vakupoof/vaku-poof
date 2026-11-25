'use client';

import { BagColor, setUi, useUi } from '@/lib/store';
import { SWATCH } from '@/data/products';

const COLORS: { id: BagColor; name: string; note: string }[] = [
  { id: 'black', name: 'Black', note: 'матовый' },
  { id: 'khaki', name: 'Khaki', note: 'полупрозрачный' },
];

/** Переключатель цвета + тумблер «Обычная / Вакуум» под 3D-моделью. */
export function BagControls() {
  const color = useUi((s) => s.color);
  const vacuum = useUi((s) => s.vacuum);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div role="radiogroup" aria-label="Цвет" className="glass flex items-center gap-1 rounded-full p-1">
        {COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            onClick={() => setUi({ color: c.id })}
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors aria-checked:bg-ink aria-checked:text-paper"
          >
            <span
              className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
              style={{ background: SWATCH[c.id], opacity: c.id === 'khaki' ? 0.9 : 1 }}
            />
            {c.name}
            <span className="hidden text-[11px] opacity-50 sm:inline">{c.note}</span>
          </button>
        ))}
      </div>

      <div role="radiogroup" aria-label="Режим" className="glass relative flex items-center rounded-full p-1 text-sm">
        <span
          aria-hidden
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.6,0,.2,1)]"
          style={{ transform: vacuum ? 'translateX(100%)' : 'none' }}
        />
        <button
          type="button"
          role="radio"
          aria-checked={!vacuum}
          onClick={() => setUi({ vacuum: false })}
          className="relative z-10 w-[118px] rounded-full py-2 transition-colors aria-checked:text-paper"
        >
          Обычная
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={vacuum}
          onClick={() => setUi({ vacuum: true })}
          className="relative z-10 w-[118px] rounded-full py-2 transition-colors aria-checked:text-paper"
        >
          Вакуум <span className="font-mono text-[12px] opacity-60">−50%</span>
        </button>
      </div>
    </div>
  );
}

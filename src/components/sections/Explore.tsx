'use client';

import { useState } from 'react';
import { Picture } from '@/components/ui/Picture';
import { SWATCH } from '@/data/products';

type ColorId = 'black' | 'khaki';
type SpotId = 'pump' | 'zipper' | 'material';

const COLORS: { id: ColorId; name: string; note: string }[] = [
  { id: 'black', name: 'Black 20', note: 'чёрная' },
  { id: 'khaki', name: 'Khaki 20', note: 'хаки, полупрозрачная' },
];

const SPOTS: { id: SpotId; title: string; text: string }[] = [
  {
    id: 'pump',
    title: 'Насос USB-C',
    text: 'Встроенный электронасос. Удерживайте кнопку 2 секунды (Press for 2s) — сумка сожмётся сама. Один заряд — 20 циклов.',
  },
  {
    id: 'zipper',
    title: 'Герметичная молния',
    text: 'Высокопрочная водонепроницаемая молния держит вакуум и не пропускает воду.',
  },
  {
    id: 'material',
    title: 'Нейлон рипстоп · 200 г',
    text: 'Водонепроницаемый и износостойкий материал. Вся сумка весит 200 г.',
  },
];

/** Положение точек на фото (в % от кадра 4:5) — отдельно для каждой расцветки. */
const POS: Record<ColorId, Record<SpotId, { x: number; y: number }>> = {
  black: {
    pump: { x: 59, y: 25.5 },
    zipper: { x: 43.5, y: 58 },
    material: { x: 27, y: 74 },
  },
  khaki: {
    pump: { x: 67.5, y: 26 },
    zipper: { x: 52, y: 58 },
    material: { x: 33, y: 76 },
  },
};

/**
 * «Изучите сумку»: крупное реальное фото, переключатель расцветки
 * и 3 кликабельные точки-подсказки поверх товара.
 */
export function Explore() {
  const [color, setColor] = useState<ColorId>('black');
  const [active, setActive] = useState<SpotId | null>(null);

  return (
    <section id="explore" className="bg-paper py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        {/* Левая колонка */}
        <div data-reveal className="order-2 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Изучите сумку</p>
          <h2 className="mt-3 max-w-[14ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Три детали, на которых всё держится
          </h2>
          <p className="mt-5 max-w-[42ch] text-ink/60">
            Нажмите на точки на фото — это настоящий товар, без макетов. Или выберите деталь в списке.
          </p>

          <div role="radiogroup" aria-label="Расцветка" className="mt-8 inline-flex rounded-full bg-bone p-1">
            {COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={color === c.id}
                onClick={() => {
                  setColor(c.id);
                  setActive(null);
                }}
                className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition-colors aria-checked:bg-ink aria-checked:text-paper"
              >
                <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15" style={{ background: SWATCH[c.id] }} />
                {c.name}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[13px] text-ink/45">{COLORS.find((c) => c.id === color)?.note}</p>

          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {SPOTS.map((s, i) => {
              const on = active === s.id;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(on ? null : s.id)}
                    className="flex w-full items-start gap-4 py-4 text-left"
                  >
                    <span className="mt-0.5 font-mono text-[12px] text-ink/40">0{i + 1}</span>
                    <span className="flex-1">
                      <span className="block text-[17px] font-medium tracking-tight">{s.title}</span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="mt-2 block max-w-[44ch] text-[14px] leading-relaxed text-ink/60">{s.text}</span>
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`mt-1 grid h-6 w-6 place-items-center rounded-full border border-ink/20 text-sm transition-transform duration-300 ${
                        on ? 'rotate-45 bg-ink text-paper' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Фото с точками */}
        <div className="order-1 lg:order-2">
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-[640px]"
            onClick={() => setActive(null)}
          >
            {/* Рамка с фото обрезается (clip-path), точки и карточки лежат поверх и не обрезаются */}
            <div
              data-clip
              className="absolute inset-0 overflow-hidden rounded-[28px] bg-white shadow-[0_40px_90px_-40px_rgba(14,14,15,0.45)]"
            >
              <div data-clip-inner className="absolute inset-0">
              {COLORS.map((c) => (
                <div
                  key={c.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${color === c.id ? 'opacity-100' : 'opacity-0'}`}
                  aria-hidden={color !== c.id}
                >
                  <Picture
                    base={`images/model-s/explore/model-s-${c.id}-explore`}
                    widths={[800, 1360]}
                    ratio={[4, 5]}
                    alt={`Vaku Poof Model S, ${c.name}: насос, молния и нейлон`}
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    fill
                  />
                </div>
              ))}
              </div>
            </div>

            {SPOTS.map((s) => {
              const p = POS[color][s.id];
              const on = active === s.id;
              const flip = p.x > 55; // карточка уходит влево, чтобы не вылезти за кадр
              return (
                <div key={s.id} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, transition: 'left .6s, top .6s' }}>
                  <div className="hotspot -translate-x-[15px] -translate-y-[15px]" data-active={on || undefined}>
                    <button
                      type="button"
                      className="hotspot-dot"
                      aria-expanded={on}
                      aria-label={s.title}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActive(on ? null : s.id);
                      }}
                    >
                      <span aria-hidden>+</span>
                    </button>
                    <span className="hotspot-label">{s.title}</span>
                    {on && (
                      <div
                        className="hotspot-card"
                        style={flip ? { left: 'auto', right: 0 } : undefined}
                        role="dialog"
                        aria-label={s.title}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="font-medium">{s.title}</p>
                        <p className="mt-1 text-[13px] leading-snug text-ink/70">{s.text}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

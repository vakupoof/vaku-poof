'use client';

import { HotspotId, setUi, useUi } from '@/lib/store';
import { hotspotEls } from '@/lib/hotspot-registry';

const ITEMS: { id: HotspotId; title: string; text: string }[] = [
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
    title: 'Нейлон рипстоп',
    text: 'Водонепроницаемый и износостойкий материал. Вся сумка весит 200 г.',
  },
];

/** DOM-слой хотспотов поверх Canvas; позиции пишет HotspotProjector из сцены. */
export function HotspotLayer() {
  const active = useUi((s) => s.hotspot);
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-label="Детали сумки">
      {ITEMS.map((h) => {
        const on = active === h.id;
        return (
          <div
            key={h.id}
            ref={(el) => {
              if (el) hotspotEls.set(h.id, el);
              else hotspotEls.delete(h.id);
            }}
            className="absolute left-0 top-0"
            style={{ visibility: 'hidden', opacity: 0 }}
          >
            <div className="hotspot -translate-x-[15px] -translate-y-[15px]" data-active={on || undefined}>
              <button
                type="button"
                className="hotspot-dot"
                aria-expanded={on}
                aria-label={h.title}
                onClick={() => setUi({ hotspot: on ? null : h.id })}
              >
                <span aria-hidden>+</span>
              </button>
              <span className="hotspot-label">{h.title}</span>
              {on && (
                <div className="hotspot-card" role="dialog" aria-label={h.title}>
                  <p className="font-medium">{h.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-ink/70">{h.text}</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

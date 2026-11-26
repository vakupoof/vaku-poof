'use client';

import { useState } from 'react';
import { MODEL_M_SPECS_PRELIMINARY, modelMSpecs, modelSSpecs } from '@/data/products';
import { Picture } from '@/components/ui/Picture';

type Tab = 'model-s' | 'model-m';

const TABS: {
  id: Tab;
  name: string;
  volume: string;
  specs: [string, string][];
  photos: { base: string; alt: string; widths: [number, number]; ratio: [number, number]; imgClass: string }[];
}[] = [
  {
    id: 'model-s',
    name: 'Model S',
    volume: '20 л',
    specs: modelSSpecs,
    photos: [
      { base: 'images/model-s/black/model-s-black-02', alt: 'Model S Black 20', widths: [800, 1600], ratio: [3, 2], imgClass: 'scale-[1.3]' },
      { base: 'images/model-s/khaki/model-s-khaki-02', alt: 'Model S Khaki 20', widths: [800, 1600], ratio: [3, 2], imgClass: 'scale-[1.3]' },
    ],
  },
  {
    id: 'model-m',
    name: 'Model M',
    volume: '35 л',
    specs: modelMSpecs,
    photos: [
      { base: 'images/model-m/black/model-m-black-01', alt: 'Model M Black 35', widths: [800, 1120], ratio: [4, 5], imgClass: 'scale-[1.12]' },
      { base: 'images/model-m/khaki/model-m-khaki-01', alt: 'Model M Khaki 35', widths: [800, 1120], ratio: [4, 5], imgClass: 'scale-[1.12]' },
    ],
  },
];

/** Технический паспорт обеих моделей с переключателем S / M. */
export function Specs() {
  const [tab, setTab] = useState<Tab>('model-s');
  const t = TABS.find((x) => x.id === tab)!;

  return (
    <section id="specs" className="bg-paper py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Технический паспорт</p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
              {t.name} · {t.volume}
            </h2>
          </div>
          <div role="tablist" aria-label="Модель" className="inline-flex self-start rounded-full bg-bone p-1">
            {TABS.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={tab === x.id}
                onClick={() => setTab(x.id)}
                className="rounded-full px-5 py-2.5 text-sm transition-colors aria-selected:bg-ink aria-selected:text-paper"
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
          <div key={t.id} className="grid grid-cols-2 gap-3 self-start">
            {t.photos.map((p) => (
              <div key={p.base} className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white">
                <Picture base={p.base} alt={p.alt} widths={p.widths} ratio={p.ratio} sizes="(min-width: 768px) 22vw, 46vw" fill imgClassName={p.imgClass} />
              </div>
            ))}
          </div>

          <div>
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {t.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[1fr_1.4fr] gap-6 py-4">
                  <dt className="text-ink/50">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {tab === 'model-m' && MODEL_M_SPECS_PRELIMINARY && (
              <p className="mt-4 text-[13px] leading-relaxed text-ink/45">
                Параметры Model M предварительные и будут уточнены до начала продаж.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

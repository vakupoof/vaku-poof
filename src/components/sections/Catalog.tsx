'use client';

import { useState } from 'react';
import { products, Product } from '@/data/products';
import { formatPrice } from '@/config/pricing';
import { Picture } from '@/components/ui/Picture';
import { setUi } from '@/lib/store';
import { scrollToId } from '@/components/SmoothScroll';

/** Сетка моделей в стиле Bellroy / Monos. Архитектура на 3 модели. */
export function Catalog() {
  return (
    <section id="catalog" className="bg-bone py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">Модели</h2>
          <p className="max-w-[36ch] text-ink/60">Одна технология — три размера. Model S и Model M уже в линейке, Model L на подходе.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const [ci, setCi] = useState(0);
  const color = p.colors[ci];
  const available = p.status === 'available';
  const photos = color?.photos ?? [];

  const toWaitlist = () => {
    setUi({ waitlistModel: p.id });
    scrollToId('waitlist');
  };

  return (
    <article data-reveal className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white">
        {photos.length > 0 ? (
          <>
            <Picture
              key={photos[0]}
              base={photos[0]}
              alt={`${p.name} ${color.name}`}
              widths={p.media.widths}
              ratio={p.media.ratio}
              sizes="(min-width: 768px) 33vw, 100vw"
              fill
              imgClassName={`${p.media.imgClass} transition-opacity duration-500`}
            />
            {photos[1] && (
              <Picture
                key={photos[1]}
                base={photos[1]}
                alt=""
                widths={p.media.widths}
                ratio={p.media.ratio}
                sizes="(min-width: 768px) 33vw, 100vw"
                fill
                className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                imgClassName={p.media.imgClass}
              />
            )}
          </>
        ) : (
          <Silhouette tint={color?.swatch} dashed={p.status === 'placeholder'} />
        )}
        {!available && (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-paper">
            {p.status === 'soon' ? 'Скоро в продаже' : 'Скоро'}
          </span>
        )}
        {p.volumeL && (
          <span className="absolute right-4 top-4 font-mono text-[12px] text-ink/50">{p.volumeL} л</span>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-medium tracking-tight">
            Vaku Poof {p.name}
            {color && <span className="text-ink/45"> · {color.name}</span>}
          </h3>
          <p className="mt-1 max-w-[30ch] text-[14px] text-ink/55">{p.tagline}</p>
        </div>
        {available && <p className="whitespace-nowrap text-[15px] font-medium">{formatPrice(p.id)}</p>}
      </div>

      {p.colors.length > 0 && (
        <div role="radiogroup" aria-label={`Цвет ${p.name}`} className="mt-4 flex gap-2">
          {p.colors.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={i === ci}
              aria-label={c.name}
              title={c.name}
              onClick={() => setCi(i)}
              className="h-7 w-7 rounded-full ring-1 ring-ink/15 ring-offset-2 ring-offset-bone transition-shadow aria-checked:ring-2 aria-checked:ring-ink"
              style={{ background: c.swatch }}
            />
          ))}
        </div>
      )}

      <div className="mt-5">
        {available ? (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-full bg-ink py-3.5 text-[15px] text-paper/80"
            title="Продажи откроются после объявления цены"
          >
            Скоро в продаже
          </button>
        ) : (
          <button
            type="button"
            onClick={toWaitlist}
            className="w-full rounded-full border border-ink/20 py-3.5 text-[15px] transition-colors hover:bg-ink hover:text-paper"
          >
            Лист ожидания
          </button>
        )}
      </div>
    </article>
  );
}

/** Аккуратная заглушка вместо фото для моделей без съёмки. */
function Silhouette({ tint = '#c9c5bd', dashed }: { tint?: string; dashed?: boolean }) {
  return (
    <div className="flex h-full items-center justify-center bg-gradient-to-b from-white to-bone/60">
      <svg viewBox="0 0 200 260" className="h-[62%] w-auto" aria-hidden>
        <rect
          x="30"
          y="30"
          width="140"
          height="210"
          rx="26"
          fill={dashed ? 'none' : tint}
          fillOpacity={dashed ? 0 : 0.92}
          stroke={dashed ? '#9a958c' : 'none'}
          strokeDasharray={dashed ? '6 6' : undefined}
          strokeWidth="2"
        />
        {!dashed && (
          <>
            <rect x="82" y="40" width="8" height="190" rx="3" fill="#000" fillOpacity="0.35" />
            <rect x="112" y="52" width="38" height="44" rx="10" fill="#fff" fillOpacity="0.28" />
            <circle cx="131" cy="74" r="11" fill="#000" fillOpacity="0.3" />
          </>
        )}
        <rect x="90" y="12" width="20" height="22" rx="6" fill="none" stroke={dashed ? '#9a958c' : tint} strokeWidth="5" />
      </svg>
    </div>
  );
}

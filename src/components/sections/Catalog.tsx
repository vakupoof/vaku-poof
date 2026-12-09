'use client';

import { useRef, useState } from 'react';
import { bags as products, Product } from '@/data/products';
import { formatPrice } from '@/config/pricing';
import { SHOP } from '@/config/shop';
import { Picture } from '@/components/ui/Picture';
import { addToCart, changeQty, useCart } from '@/lib/cart';
import { Snowflake } from '@/components/ui/Snowflake';
import { GiftBow } from '@/components/ui/GiftBow';
import { useNewYear } from '@/lib/useNewYear';

/** Карточки моделей в стиле Bellroy / Monos: только товары в наличии (S и M). */
export function Catalog() {
  const newYear = useNewYear();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // на телефоне карточки — горизонтальный snap-слайдер; индикатор по ближайшей карточке
  const onScroll = () => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 16)));
  };
  const goTo = (i: number) => {
    const el = trackRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: i * (card.offsetWidth + 16), behavior: 'smooth' });
  };
  const cur = products[Math.min(active, products.length - 1)];

  return (
    <section id="catalog" className="bg-bone py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            {newYear && (
              <p className="mb-4 flex w-fit items-center gap-2 rounded-full bg-[#c8102e] px-4 py-1.5 text-[13px] font-medium text-white shadow-[0_6px_18px_-8px_rgba(200,16,46,0.7)]">
                <Snowflake className="h-3.5 w-3.5 shrink-0 text-white" />
                Отличный подарок к Новому году · −5% от 2 шт.
              </p>
            )}
            <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">Цены</h2>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-paper">
              <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[12px] text-ink">−{SHOP.discountPercent}%</span>
              при заказе от {SHOP.discountFromQty} любых сумок
            </p>
          </div>
          <p className="max-w-[36ch] text-ink/60">Одна технология — два размера. Выберите модель и цвет.</p>
        </div>
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-auto md:mt-14 md:grid md:max-w-[1000px] md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 md:hidden" role="tablist" aria-label="Модели">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`${p.name} (${p.volumeL} л)`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${active === i ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
            />
          ))}
          <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/45">
            {cur.name} · {cur.volumeL} л
          </span>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const newYear = useNewYear();
  // сразу выбран первый цвет, который есть в наличии
  const [ci, setCi] = useState(() => Math.max(0, p.colors.findIndex((c) => c.inStock)));
  const color = p.colors[ci];
  const photos = color.photos;
  const { items } = useCart();
  const inCart = items.find((i) => i.productId === p.id && i.colorId === color.id)?.qty ?? 0;

  return (
    <article data-reveal className="group flex w-[82%] shrink-0 snap-center flex-col md:w-auto md:shrink">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white">
        <Picture
          key={photos[0]}
          base={photos[0]}
          alt={`${p.name} ${color.name}`}
          widths={p.media.widths}
          ratio={p.media.ratio}
          sizes="(min-width: 768px) 50vw, 100vw"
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
            sizes="(min-width: 768px) 50vw, 100vw"
            fill
            className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            imgClassName={p.media.imgClass}
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 font-mono text-[11px] tracking-[0.1em] text-paper">
          −{SHOP.discountPercent}% от {SHOP.discountFromQty} шт.
        </span>
        {p.volumeL && (
          <span className={`absolute top-4 font-mono text-[12px] text-ink/50 ${newYear ? 'right-[76px]' : 'right-4'}`}>{p.volumeL} л</span>
        )}
        {/* новогодний подарочный бант в углу карточки (src/config/season.ts) */}
        {newYear && <GiftBow className="pointer-events-none absolute right-2 top-2 h-[50px] w-[64px] drop-shadow-[0_3px_4px_rgba(120,10,25,0.25)]" />}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <h3 className="text-xl font-medium tracking-tight">
            {p.name} · {p.volumeL} л
            <span className="text-ink/45"> · {color.name}</span>
          </h3>
          <p className="mt-1 max-w-[30ch] text-[14px] text-ink/55">{p.tagline}</p>
        </div>
        <p className="whitespace-nowrap rounded-full bg-lime px-4 py-1.5 text-3xl font-bold leading-none tracking-tight text-ink tabular-nums">
          {formatPrice(p.id)}
        </p>
      </div>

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

      {/* статус наличия выбранного цвета */}
      <p
        className={`mt-3 inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[13px] font-medium ${
          color.inStock ? 'bg-[#dff0e3] text-[#1d6b35]' : 'bg-ink/8 text-ink/55'
        }`}
        aria-live="polite"
      >
        {color.inStock ? (
          <>
            <span aria-hidden className="text-[10px] leading-none text-[#2fa24f]">●</span> В наличии
          </>
        ) : (
          'Нет в наличии'
        )}
      </p>

      <div className="mt-4 flex flex-col gap-2">
        {!color.inStock ? (
          <>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full cursor-not-allowed rounded-full bg-ink/10 py-3.5 text-[15px] text-ink/40"
            >
              Нет в наличии
            </button>
            <p className="text-center text-[12px] text-ink/45">Выберите другой цвет</p>
          </>
        ) : (
          <>
        <button
          type="button"
          onClick={() => addToCart(p.id, color.id, true)}
          className="w-full rounded-full bg-ink py-3.5 text-[15px] text-paper transition-transform hover:scale-[1.02]"
        >
          Купить в 1 клик
        </button>
        {inCart > 0 ? (
          <div className="flex w-full items-center justify-between rounded-full border border-ink py-1.5 pl-1.5 pr-1.5 text-[15px]">
            <button
              type="button"
              onClick={() => changeQty(p.id, color.id, -1)}
              aria-label="Убрать одну из корзины"
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl leading-none hover:bg-ink hover:text-paper"
            >
              −
            </button>
            <span>{inCart} шт. в корзине</span>
            <button
              type="button"
              onClick={() => changeQty(p.id, color.id, 1)}
              aria-label="Добавить ещё одну в корзину"
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl leading-none hover:bg-ink hover:text-paper"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToCart(p.id, color.id)}
            className="w-full rounded-full border border-ink/25 py-3.5 text-[15px] transition-colors hover:bg-ink hover:text-paper"
          >
            Добавить в корзину
          </button>
        )}
          </>
        )}
      </div>
    </article>
  );
}

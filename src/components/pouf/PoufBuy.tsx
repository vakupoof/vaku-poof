'use client';

import { useState } from 'react';
import { pouf, POUF_SPECS } from '@/data/products';
import { formatPrice } from '@/config/pricing';
import { SHOP } from '@/config/shop';
import { Picture } from '@/components/ui/Picture';
import { addToCart, changeQty, useCart } from '@/lib/cart';

const ROWS: [string, string][] = [
  ['Объём', `${POUF_SPECS.volumeL} л`],
  ['Размер в разложенном виде', `${POUF_SPECS.size} (высота ${POUF_SPECS.heightCm} см)`],
  ['Максимальная нагрузка', `до ${POUF_SPECS.maxLoadKg} кг`],
  ['Материал', 'износостойкая мебельная экокожа'],
  ['В сложенном виде', `${POUF_SPECS.folded}, ${POUF_SPECS.foldedWeight}`],
  ['Комплектация', 'чехол-органайзер без наполнителя'],
];

/** Выбор цвета, галерея, цена и покупка: тот же общий список корзины, что и у сумок. */
export function PoufBuy() {
  const [ci, setCi] = useState(0);
  const [pi, setPi] = useState(0);
  const color = pouf.colors[ci];
  const photos = color.photos;
  const { items } = useCart();
  const inCart = items.find((i) => i.productId === pouf.id && i.colorId === color.id)?.qty ?? 0;
  const pick = (i: number) => {
    setCi(i);
    setPi(0);
  };

  return (
    <section id="buy" className="bg-bone py-20 md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        {/* галерея */}
        <div data-reveal className="mx-auto w-full max-w-[560px] lg:mx-0">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-white">
            <Picture
              key={photos[pi]}
              base={photos[pi]}
              alt={`Пуф-органайзер, ${color.name}, фото ${pi + 1}`}
              widths={pouf.media.widths}
              ratio={pouf.media.ratio}
              sizes="(min-width: 1024px) 45vw, 100vw"
              fill
            />
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2" role="tablist" aria-label="Фотографии">
            {photos.map((base, i) => (
              <button
                key={base}
                type="button"
                role="tab"
                aria-selected={pi === i}
                aria-label={`Фото ${i + 1}`}
                onClick={() => setPi(i)}
                className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white opacity-70 ring-1 ring-ink/10 transition aria-selected:opacity-100 aria-selected:ring-2 aria-selected:ring-ink"
              >
                <Picture base={base} alt="" widths={pouf.media.widths} ratio={pouf.media.ratio} sizes="120px" fill />
              </button>
            ))}
          </div>
        </div>

        {/* выбор и покупка */}
        <div data-reveal className="flex flex-col">
          <h2 className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            {pouf.name}
            <span className="block text-ink/45">
              {POUF_SPECS.volumeL} л · {color.name}
            </span>
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <p className="whitespace-nowrap rounded-full bg-lime px-4 py-1.5 text-3xl font-bold leading-none tracking-tight text-ink tabular-nums">{formatPrice('pouf')}</p>
            <p className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-paper">
              <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[11px] text-ink">−{SHOP.discountPercent}%</span>
              при заказе от {SHOP.discountFromQty} шт.
            </p>
          </div>

          <div role="radiogroup" aria-label="Цвет пуфа" className="mt-6 flex flex-wrap gap-3">
            {pouf.colors.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={i === ci}
                onClick={() => pick(i)}
                className="flex items-center gap-2.5 rounded-full border border-ink/15 bg-white py-1.5 pl-1.5 pr-4 text-[14px] transition-colors aria-checked:border-ink aria-checked:ring-1 aria-checked:ring-ink"
              >
                <span className="h-7 w-7 rounded-full ring-1 ring-black/15" style={{ background: c.swatch }} aria-hidden />
                {c.name}
              </button>
            ))}
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-[#dff0e3] px-3 py-1 text-[13px] font-medium text-[#1d6b35]" aria-live="polite">
            <span aria-hidden className="text-[10px] leading-none text-[#2fa24f]">●</span> В наличии
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:max-w-[420px]">
            <button
              type="button"
              onClick={() => addToCart(pouf.id, color.id, true)}
              className="w-full rounded-full bg-ink py-3.5 text-[15px] text-paper transition-transform hover:scale-[1.02]"
            >
              Купить в 1 клик
            </button>
            {inCart > 0 ? (
              <div className="flex w-full items-center justify-between rounded-full border border-ink py-1.5 pl-1.5 pr-1.5 text-[15px]">
                <button type="button" onClick={() => changeQty(pouf.id, color.id, -1)} aria-label="Убрать один из корзины" className="flex h-10 w-10 items-center justify-center rounded-full text-xl leading-none hover:bg-ink hover:text-paper">
                  −
                </button>
                <span>{inCart} шт. в корзине</span>
                <button type="button" onClick={() => changeQty(pouf.id, color.id, 1)} aria-label="Добавить ещё один в корзину" className="flex h-10 w-10 items-center justify-center rounded-full text-xl leading-none hover:bg-ink hover:text-paper">
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(pouf.id, color.id)}
                className="w-full rounded-full border border-ink/25 py-3.5 text-[15px] transition-colors hover:bg-ink hover:text-paper"
              >
                В корзину
              </button>
            )}
          </div>

          {/* главное про комплектацию — заметно, чтобы не было претензий «а где наполнитель» */}
          <div className="mt-6 rounded-2xl border-2 border-ink bg-white p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">Комплектация</p>
            <p className="mt-1.5 text-[17px] font-semibold leading-snug">Поставляется чехол-органайзер без наполнителя</p>
            <p className="mt-1 text-[14px] leading-snug text-ink/60">Наполните его {POUF_SPECS.fill}.</p>
          </div>

          <dl className="mt-6 divide-y divide-ink/10 rounded-2xl bg-white/60 px-4 text-[14px]">
            {ROWS.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5">
                <dt className="text-ink/55">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

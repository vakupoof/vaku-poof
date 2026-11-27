'use client';

import { useRef, useState } from 'react';
import { asset } from '@/lib/asset';

type Review = {
  name: string;
  platform: 'Wildberries' | 'Ozon';
  text: string;
  photo: string;
  alt: string;
  /** позиция кадрирования фото в карточке */
  pos?: string;
};

/** Реальные отзывы с Wildberries и Ozon (скриншоты владельца, raw-media/reviews). Тексты — как у покупателей, без правок смысла. */
const REVIEWS: Review[] = [
  {
    name: 'Евгения',
    platform: 'Wildberries',
    text: 'Очень удобно, что насос уже встроен, удобно в поездках — никаких дополнительных приблуд не нужно. Мешок добротный, прочный, насос работает.',
    photo: 'images/reviews/review-evgeniya',
    alt: 'Сжатая сумка с вещами в чемодане, фото из отзыва покупателя',
    pos: 'object-[50%_45%]',
  },
  {
    name: 'Кирилл К.',
    platform: 'Ozon',
    text: 'Всё работает, на удивление)) стягивает отлично.',
    photo: 'images/reviews/review-kirill',
    alt: 'Сжатая сумка в чемодане, фото из отзыва покупателя',
  },
  {
    name: 'Ольга',
    platform: 'Wildberries',
    text: 'Очень удобный и качественный мешок. Рекомендую всех размеров. Не пахнет, материал очень плотный. Размерный ряд полностью совпадает для всех размеров чемоданов.',
    photo: 'images/reviews/review-olga',
    alt: 'Сжатая сумка в чемодане, фото из отзыва покупателя',
    pos: 'object-[50%_55%]',
  },
  {
    name: 'Николай З.',
    platform: 'Ozon',
    text: 'Хорошая сумка. Вакуумный мотор компактный и достаточно мощный. В поездке показала себя отлично. Заряда хватает.',
    photo: 'images/reviews/review-nikolay',
    alt: 'Герметичная молния крупным планом, фото из отзыва покупателя',
  },
  {
    name: 'Арина',
    platform: 'Wildberries',
    text: 'Хорошие органайзеры. Всё работает.',
    photo: 'images/reviews/review-arina',
    alt: 'Коричневая вакуумная сумка с насосом, фото из отзыва покупателя',
    pos: 'object-[50%_50%]',
  },
  {
    name: 'Эльвира',
    platform: 'Wildberries',
    text: 'Быстро, удобно, нет запаха. Рекомендую!',
    photo: 'images/reviews/review-elvira',
    alt: 'Чёрная сжатая сумка со встроенным насосом, фото из отзыва покупателя',
    pos: 'object-[50%_40%]',
  },
];

/** Отзывы покупателей: на десктопе сетка 3×2, на телефоне — snap-слайдер. */
export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    setActive(Math.min(REVIEWS.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
  };
  const goTo = (i: number) => {
    const el = trackRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: i * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  return (
    <section id="reviews" className="bg-ink py-16 text-paper md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Отзывы покупателей</h2>
          <p className="text-[14px] text-paper/55">Реальные отзывы с Wildberries и Ozon · фото от покупателей</p>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              data-reveal
              className="flex w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl bg-white/[0.05] ring-1 ring-white/10 md:w-auto md:shrink"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-black">
                <picture>
                  <source srcSet={asset(`${r.photo}.webp`)} type="image/webp" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(`${r.photo}.jpg`)}
                    alt={r.alt}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover ${r.pos ?? ''}`}
                  />
                </picture>
              </div>
              <figcaption className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/55">
                  Отзыв с {r.platform} · 5.0 <span className="text-lime">★</span>
                </p>
                <blockquote className="mt-3 flex-1 text-[15px] leading-snug text-paper/90">«{r.text}»</blockquote>
                <p className="mt-4 text-[14px] font-medium">{r.name}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 md:hidden" role="tablist" aria-label="Отзывы">
          {REVIEWS.map((r, i) => (
            <button
              key={r.name}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Отзыв ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${active === i ? 'w-6 bg-paper' : 'w-2 bg-paper/30'}`}
            />
          ))}
          <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/50">
            {active + 1} из {REVIEWS.length}
          </span>
        </div>
      </div>
    </section>
  );
}

import { POUF_SPECS } from '@/data/products';
import { SHOP } from '@/config/shop';

export const FAQ = [
  {
    q: 'Чем наполнять пуф?',
    a: `Пуф поставляется без наполнителя. Наполните его ${POUF_SPECS.fill}: чехол вмещает до ${POUF_SPECS.volumeL} л. Чем плотнее заполнен чехол, тем устойчивее пуф.`,
  },
  {
    q: 'Выдержит ли пуф взрослого человека?',
    a: `Да, он рассчитан на нагрузку до ${POUF_SPECS.maxLoadKg} кг. Наполняйте чехол плотно, чтобы он держал форму.`,
  },
  {
    q: 'Как ухаживать за экокожей?',
    a: 'Протирайте поверхность мягкой влажной тканью. Не используйте абразивные средства и жёсткие щётки, держите пуф подальше от источников сильного нагрева.',
  },
  {
    q: 'Как доставляется пуф?',
    a: `Чехол отправляется в сложенном виде (${POUF_SPECS.folded}, ${POUF_SPECS.foldedWeight}) из ${SHOP.shipFrom} через Яндекс Доставку или в ПВЗ Wildberries и Ozon. Стоимость доставки по вашему городу считается в корзине.`,
  },
];

/** Короткий FAQ на нативных <details>: работает без JS, подходит для поиска. */
export function PoufFaq() {
  return (
    <section id="faq" className="bg-bone py-20 md:py-32">
      <div className="mx-auto max-w-[900px] px-5 md:px-10">
        <h2 data-reveal className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
          Частые вопросы
        </h2>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 text-xl leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

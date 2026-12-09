import { SHOP } from '@/config/shop';
import { PAYMENTS_ENABLED } from '@/lib/pay';

const ic = {
  viewBox: '0 0 24 24',
  className: 'h-6 w-6',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const STEPS = [
  {
    title: 'Заказ',
    text: `Выбираете товар, цвет и удобную службу (Яндекс, ПВЗ WB или Ozon). От ${SHOP.discountFromQty} шт. одного типа (сумки или пуфы) — скидка −${SHOP.discountPercent}%.`,
    icon: (
      <svg {...ic}>
        <path d="M5 8h14l-1.2 11.200a1.500 1.500 0 0 1-1.500 1.300H7.700a1.500 1.500 0 0 1-1.500-1.300L5 8Z" />
        <path d="M9 8V6.500a3 3 0 0 1 6 0V8" />
      </svg>
    ),
  },
  {
    title: 'Расчёт и оплата',
    text: PAYMENTS_ENABLED
      ? 'Доставка из Новосибирска считается в корзине по вашему городу. Платите на сайте картой или СБП, чек придёт на email. Для дальних направлений сначала рассчитываем доставку вручную по заявке в мессенджер.'
      : `Проверяем заказ, предварительно рассчитываем точную стоимость и срок доставки из ${SHOP.shipFrom} до вашего ПВЗ и присылаем в чат вместе с официальной ссылкой ИП для оплаты (СБП или карта).`,
    icon: (
      <svg {...ic}>
        <rect x="3" y="6" width="18" height="12" rx="2.500" />
        <path d="M3 10h18M7 15h3" />
      </svg>
    ),
  },
  {
    title: 'Доставка в ПВЗ',
    text: 'Отправляем посылку и присылаем трек-номер для отслеживания.',
    icon: (
      <svg {...ic}>
        <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
        <path d="m4 7 8 4 8-4M12 11v10" />
      </svg>
    ),
  },
  {
    title: 'Возврат 7 дней',
    text: 'Новый товар можно вернуть за 7 дней (обратная пересылка за счёт покупателя). Брак меняем за наш счёт.',
    icon: (
      <svg {...ic}>
        <path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z" />
        <path d="m9 12 2.200 2.200L15.500 10" />
      </svg>
    ),
  },
];

function Arrow() {
  return (
    <div aria-hidden className="flex shrink-0 items-center justify-center text-ink/35">
      <svg viewBox="0 0 24 24" className="h-6 w-6 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M14 6l6 6-6 6" />
      </svg>
    </div>
  );
}

/** Схема «Заказ → Оплата → Доставка → Возврат»: на десктопе в линию, на телефоне вертикальной цепочкой. */
export function Delivery() {
  return (
    <section id="delivery" className="bg-bone py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <h2 data-reveal className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Доставка, оплата и возврат
        </h2>
        <ol className="mt-8 flex flex-col gap-1 md:mt-12 md:flex-row md:items-stretch md:gap-2">
          {STEPS.flatMap((s, i) => {
            const card = (
              <li key={s.title} data-reveal className="flex gap-4 rounded-3xl bg-white p-5 md:flex-1 md:flex-col md:gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-lime">{s.icon}</span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">Шаг {i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-tight tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[13px] leading-snug text-ink/60">{s.text}</p>
                </div>
              </li>
            );
            return i < STEPS.length - 1 ? [card, <Arrow key={`a${i}`} />] : [card];
          })}
        </ol>
      </div>
    </section>
  );
}

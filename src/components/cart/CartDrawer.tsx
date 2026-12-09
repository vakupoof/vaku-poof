'use client';

import { useEffect, useMemo, useState } from 'react';
import { asset } from '@/lib/asset';
import { useCart, setCartOpen, changeQty, removeFromCart, rub, CartLine } from '@/lib/cart';
import { MaxLogo } from '@/components/ui/MaxLogo';
import { CityPicker } from '@/components/cart/CityPicker';
import { estimateShipping, needsManualQuote, parcelWeightG, type Place } from '@/lib/shipping';
import { PAYMENTS_ENABLED, requestPayment } from '@/lib/pay';
import { SHOP, DELIVERY, DeliveryId, MAX_URL, TELEGRAM_URL, MARKETPLACE_LINKS, whatsappUrl } from '@/config/shop';

function DeliveryIcon({ id }: { id: DeliveryId }) {
  if (id === 'yandex')
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#fc3f1d" />
        <path d="M22.4 31h3.2V9h-4.1c-4 0-6.1 2-6.1 5.1 0 2.4 1.1 3.8 3.3 5.3l-4 11.6h3.4l3.6-10.6-1.2-.8c-1.6-1.1-2.3-1.9-2.3-3.6 0-1.8 1.1-2.8 2.9-2.8h1.3V31Z" fill="#fff" />
      </svg>
    );
  if (id === 'wb')
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#cb11ab" />
        <path d="M8 14l4.500 13 4-9.500L21 27l4.500-13" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" transform="translate(2.500 0)" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#005bff" />
      <circle cx="20" cy="20" r="8.500" fill="none" stroke="#fff" strokeWidth="3.200" />
    </svg>
  );
}

function buildOrderText(p: {
  lines: CartLine[];
  subtotal: number;
  discount: number;
  total: number;
  name: string;
  phone: string;
  email: string;
  place: Place;
  address: string;
  delivery: string;
  shipEst: number;
  grandTotal: number;
  manual: boolean;
}) {
  const rows = p.lines.map(
    (l, i) => `${i + 1}. ${l.title}, ${l.colorName} — ${l.qty} шт. × ${rub(l.unitPrice)} = ${rub(l.qty * l.unitPrice)}`,
  );
  const out = ['Заказ с сайта Vaku Poof', '', ...rows, ''];
  if (p.discount > 0) {
    out.push(`Сумма без скидки: ${rub(p.subtotal)}`, `Скидка ${SHOP.discountPercent}% (от ${SHOP.discountFromQty} шт. одного типа): −${rub(p.discount)}`);
  }
  out.push(
    `Итого за товар: ${rub(p.total)}`,
    '',
    `ФИО получателя: ${p.name}`,
    `Телефон: ${p.phone}`,
    `Email: ${p.email}`,
    `Город / населённый пункт: ${p.place.name}${p.place.region !== p.place.name ? `, ${p.place.region}` : ''}${p.place.exact ? '' : ' (нет в справочнике, расчёт по центру области)'}`,
    `Адрес ПВЗ или улица и дом: ${p.address}`,
    `Доставка: ${p.delivery}`,
    `Ориентир доставки до ${p.place.exact ? 'г. ' : ''}${p.place.name}: ~${rub(p.shipEst)} (расчёт по расстоянию от ${SHOP.shipFrom})`,
    `Примерный итог с доставкой: ~${rub(p.grandTotal)}`,
    p.manual
      ? 'Дальнее направление: прошу рассчитать точную стоимость и срок доставки'
      : 'Точную цену и срок доставки подтвердим в чате перед оплатой',
    'Оплата — после подтверждения стоимости',
  );
  return out.join('\n');
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/** Запасной вариант: заказ на маркетплейсе. Кнопки только здесь — в самом низу прокрутки корзины, не в «Ценах». */
function MarketplaceButtons() {
  return (
    <div className="mt-8 border-t border-ink/10 pt-4">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">Альтернативный способ покупки</h3>
      <p className="mt-2 text-[12px] leading-snug text-ink/60">
        На сайте цена ниже и скидка −5% от 2 шт., но при желании можно посмотреть отзывы или заказать на маркетплейсе
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <a
          href={MARKETPLACE_LINKS.wildberries}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A73AFD] to-[#CB11AB] text-[14px] font-semibold text-white transition-transform hover:scale-[1.03]"
        >
          <svg viewBox="0 0 28 20" className="h-4 w-6 shrink-0" aria-hidden>
            <path d="M2 3l4.500 13 4-9.500L15 16l4.500-13M20 3l3.500 10L26 3" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Wildberries
        </a>
        <a
          href={MARKETPLACE_LINKS.ozon}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#005BFF] text-[14px] font-semibold text-white transition-transform hover:scale-[1.03]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden>
            <circle cx="12" cy="12" r="7.500" fill="none" stroke="#fff" strokeWidth="3.200" />
          </svg>
          OZON
        </a>
      </div>
    </div>
  );
}

const field =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink';

export function CartDrawer() {
  const { open, lines, subtotal, discount, discounted, discountedCategories, upsell, total } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  const [place, setPlace] = useState<Place | null>(null);
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [paying, setPaying] = useState(false);
  const [notice, setNotice] = useState('');
  const [delivery, setDelivery] = useState<DeliveryId>('yandex');
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [order, setOrder] = useState<{ text: string; copied: boolean } | null>(null);
  const [recopied, setRecopied] = useState(false);
  // ссылки на маркетплейсы ведут на карточку сумки: для корзины только с пуфами их не показываем
  const hasBags = lines.some((l) => l.category === 'bag');

  // ориентир доставки: вес из корзины + расстояние от Новосибирска (локальный расчёт, src/lib/shipping.ts)
  const weightG = useMemo(() => parcelWeightG(lines), [lines]);
  const ship = useMemo(() => (place ? estimateShipping(place, weightG) : null), [place, weightG]);
  const shipEst = ship ? ship.byCarrier[delivery] : 0;
  const grandTotal = total + shipEst;
  // дальнее / авиа-направление — только заявка на точный расчёт; online — оплата на сайте с фиксированной ценой доставки
  const manual = place ? needsManualQuote(place) : false;
  const online = PAYMENTS_ENABLED && !manual;
  const approx = online ? '' : '~';

  useEffect(() => setNotice(''), [place, delivery, lines.length]);

  // блокировка прокрутки страницы + Esc
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // после закрытия возвращаемся к корзине, а не к экрану подтверждения
  useEffect(() => {
    if (!open) setOrder(null);
  }, [open]);

  const validate = (form: HTMLFormElement | null) => {
    const err = {
      name: !name.trim(),
      phone: phone.replace(/\D/g, '').length < 10,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()),
      city: !place,
      address: !address.trim(),
      consent: !consent,
    };
    setErrors(err);
    const bad = Object.values(err).some(Boolean);
    if (bad) {
      setNotice(
        err.name || err.phone || err.email || err.city || err.address
          ? 'Заполните поля, отмеченные красным'
          : 'Отметьте согласие с офертой и политикой',
      );
      setTimeout(() => form?.querySelector('[aria-invalid="true"]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
    } else setNotice('');
    return !bad && lines.length > 0 && !!place && !!ship;
  };

  /** Заявка в мессенджер: копируем текст и показываем выбор мессенджера. */
  const sendToMessenger = async (form: HTMLFormElement | null) => {
    if (!validate(form) || !place) return;
    const text = buildOrderText({
      lines,
      subtotal,
      discount,
      total,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      place,
      address: address.trim(),
      delivery: DELIVERY.find((d) => d.id === delivery)!.name,
      shipEst,
      grandTotal,
      manual,
    });
    const copied = await copyText(text);
    setOrder({ text, copied });
    setRecopied(false);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // мессенджер — только для дальних направлений (и если адрес функции оплаты не задан при сборке)
    if (manual || !PAYMENTS_ENABLED) return sendToMessenger(form);
    if (!validate(form) || !place || paying) return;
    setPaying(true);
    try {
      const url = await requestPayment({
        items: lines.map(({ productId, colorId, qty }) => ({ productId, colorId, qty })),
        place: { name: place.name, region: place.region, exact: place.exact },
        delivery,
        shippingPrice: shipEst,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        consent,
      });
      window.location.assign(url);
    } catch (err) {
      setNotice((err as Error).message);
      setPaying(false);
    }
  };

  const recopy = async () => {
    if (!order) return;
    await copyText(order.text);
    setRecopied(true);
    setTimeout(() => setRecopied(false), 2000);
  };

  return (
    <div className={`fixed inset-0 z-[100] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
        data-lenis-prevent
        className={`absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-paper text-ink shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="text-xl font-semibold tracking-tight">{order ? 'Заказ оформлен' : 'Корзина'}</h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Закрыть корзину" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {order ? (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6" data-lenis-prevent>
            <p className="text-lg font-medium leading-snug">
              {order.copied ? 'Заказ скопирован — выберите удобный мессенджер для отправки' : 'Выберите мессенджер и отправьте заказ — скопируйте текст кнопкой ниже'}
            </p>
            <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-white p-4 font-sans text-[13px] leading-relaxed text-ink/70">{order.text}</pre>
            <div className="mt-5 flex flex-col gap-3">
              <div>
                <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center rounded-full bg-ink py-4 text-[15px] font-medium text-paper transition-transform hover:scale-[1.02]">
                  <MaxLogo className="mr-2.5 h-7 w-7" />
                  Отправить в MAX
                </a>
                <p className="mt-2 text-center text-[12px] text-ink/55">Вставьте скопированный заказ в чат</p>
              </div>
              <a href={whatsappUrl(order.text)} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center rounded-full border border-ink/25 py-3.5 text-[15px] transition-colors hover:bg-ink hover:text-paper">
                Отправить в WhatsApp
              </a>
              <div>
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center rounded-full border border-ink/25 py-3.5 text-[15px] transition-colors hover:bg-ink hover:text-paper">
                  Отправить в Telegram
                </a>
                <p className="mt-2 text-center text-[12px] text-ink/55">Нажмите «Запустить» в боте и вставьте скопированный заказ</p>
              </div>
            </div>
            <button type="button" onClick={recopy} className="mt-5 text-center text-[14px] text-ink/60 underline underline-offset-4 hover:text-ink">
              {recopied ? 'Скопировано ✓' : 'Скопировать текст заказа ещё раз'}
            </button>
            <button type="button" onClick={() => setOrder(null)} className="mt-3 text-center text-[13px] text-ink/45 hover:text-ink">
              ← Вернуться в корзину
            </button>
            {hasBags && <MarketplaceButtons />}
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-lg font-medium">В корзине пока пусто</p>
            <p className="max-w-[28ch] text-[14px] text-ink/55">Выберите товар и цвет — и добавьте его в корзину.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <a href={`${asset('')}#catalog`} onClick={() => setCartOpen(false)} className="rounded-full bg-ink px-6 py-3 text-[14px] text-paper">
                Вакуумные сумки
              </a>
              <a href={asset('pouf/#buy')} onClick={() => setCartOpen(false)} className="rounded-full border border-ink/25 px-6 py-3 text-[14px]">
                Пуфы
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-5" data-lenis-prevent>
              <ul className="divide-y divide-ink/10">
                {lines.map((l) => (
                  <li key={`${l.productId}-${l.colorId}`} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white">
                      {l.photo && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset(`${l.photo}-800.webp`)} alt={`${l.name} ${l.colorName}`} className="h-full w-full object-cover" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium leading-tight">{l.title}</p>
                          <p className="mt-0.5 text-[13px] text-ink/55">{l.colorName}</p>
                        </div>
                        <button type="button" onClick={() => removeFromCart(l.productId, l.colorId)} aria-label={`Удалить ${l.title}, ${l.colorName}`} className="-mr-1 flex h-7 w-7 items-center justify-center rounded-full text-ink/40 hover:bg-ink/10 hover:text-ink">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
                          </svg>
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-ink/15">
                          <button type="button" onClick={() => changeQty(l.productId, l.colorId, -1)} aria-label="Уменьшить количество" className="flex h-8 w-8 items-center justify-center text-lg leading-none hover:text-ink/60">−</button>
                          <span className="w-6 text-center font-mono text-[13px]">{l.qty}</span>
                          <button type="button" onClick={() => changeQty(l.productId, l.colorId, 1)} aria-label="Увеличить количество" className="flex h-8 w-8 items-center justify-center text-lg leading-none hover:text-ink/60">+</button>
                        </div>
                        <p className="text-[15px] font-medium">{rub(l.qty * l.unitPrice)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {discounted && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper">
                  <span className="text-lime">✓</span> Скидка −{SHOP.discountPercent}% применена
                  {discountedCategories.length === 1 && <span className="font-normal text-paper/60">· {discountedCategories[0] === 'bag' ? 'на сумки' : 'на пуфы'}</span>}
                </p>
              )}
              {upsell.map((cat) => (
                <p key={cat} className="mt-4 rounded-xl bg-lime/40 px-4 py-3 text-[13px] leading-snug">
                  {cat === 'bag'
                    ? `Добавьте ещё 1 сумку — скидка ${SHOP.discountPercent}% на все сумки в заказе`
                    : `Добавьте ещё 1 пуф — скидка ${SHOP.discountPercent}% на все пуфы в заказе`}
                </p>
              ))}

              <div className="mt-7 space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">Данные для заказа</h3>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Иванов Иван Иванович (для получения в ПВЗ)" aria-label="ФИО полностью" aria-invalid={errors.name} className={`${field} ${errors.name ? 'border-red-500' : ''}`} />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 999 000-00-00" aria-label="Телефон" aria-invalid={errors.phone} className={`${field} ${errors.phone ? 'border-red-500' : ''}`} />
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" inputMode="email" autoComplete="email" placeholder="Email (для электронного чека)" aria-label="Email (для электронного чека)" aria-invalid={errors.email} className={`${field} ${errors.email ? 'border-red-500' : ''}`} />
                <CityPicker
                  query={cityQuery}
                  onQuery={setCityQuery}
                  place={place}
                  onPlace={setPlace}
                  invalid={errors.city}
                  active={open}
                  className={field}
                />
                <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Адрес ПВЗ (улица, дом)" aria-label="Адрес ПВЗ (улица, дом)" maxLength={140} aria-invalid={errors.address} className={`${field} ${errors.address ? 'border-red-500' : ''}`} />
                {errors.city && <p className="text-[13px] text-red-600">Выберите город из списка (или область, если его нет)</p>}
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">Доставка</h3>
                <div role="radiogroup" aria-label="Служба доставки" className="mt-3 grid gap-2">
                  {DELIVERY.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      role="radio"
                      aria-checked={delivery === d.id}
                      onClick={() => setDelivery(d.id)}
                      className="flex items-center gap-3 rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-left text-[15px] transition-colors aria-checked:border-ink aria-checked:ring-1 aria-checked:ring-ink"
                    >
                      <DeliveryIcon id={d.id} />
                      <span className="flex-1">{d.name}</span>
                      {ship && <span className="font-mono text-[13px] text-ink/60">{approx}{rub(ship.byCarrier[d.id])}</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/60 p-4">
              <dl className="space-y-1.5 text-[14px]">
                {discounted && (
                  <>
                    <div className="flex justify-between text-ink/60">
                      <dt>Сумма без скидки</dt>
                      <dd>{rub(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Скидка {SHOP.discountPercent}% (от {SHOP.discountFromQty} шт. одного типа)</dt>
                      <dd>−{rub(discount)}</dd>
                    </div>
                  </>
                )}
                <div className="flex justify-between pt-1 text-base font-semibold">
                  <dt>Товары{discounted ? ' (со скидкой)' : ''}</dt>
                  <dd>{rub(total)}</dd>
                </div>
                {place && ship ? (
                  <>
                    <div className="flex justify-between gap-3">
                      <dt>
                        {online ? 'Доставка' : 'Ориентировочная доставка'}
                        <span className="block text-[12px] text-ink/50">
                          {DELIVERY.find((d) => d.id === delivery)!.name} до {place.exact ? 'г. ' : ''}{place.name}
                        </span>
                      </dt>
                      <dd className="shrink-0">{approx}{rub(shipEst)}</dd>
                    </div>
                    <div className="flex justify-between gap-3 border-t border-ink/10 pt-2 text-base font-semibold">
                      <dt>{online ? 'Итого с доставкой' : 'Примерный итог с доставкой'}</dt>
                      <dd className="shrink-0 whitespace-nowrap">{approx}{rub(grandTotal)}</dd>
                    </div>
                  </>
                ) : (
                  <p className="pt-1 text-[12px] text-ink/50">Выберите город — покажем ориентир стоимости доставки из {SHOP.shipFrom}.</p>
                )}
              </dl>
              {manual ? (
                <p className="mt-3 rounded-xl bg-[#fdecee] px-3 py-2.5 text-[12px] leading-snug text-[#8f0f22]">
                  Дальнее направление: точную стоимость доставки рассчитаем вручную. Отправьте заявку в мессенджер — оплата после расчёта.
                </p>
              ) : online ? (
                <p className="mt-3 text-[12px] leading-snug text-ink/55">
                  Оплата картой, через СБП или T-Pay на странице банка, электронный чек придёт на email. Доставка из {SHOP.shipFrom} оплачивается вместе с заказом.
                </p>
              ) : (
                <>
                  <p className="mt-3 text-[12px] leading-snug text-ink/55">
                    Оплата за товар — по СБП или картой (пришлём официальную ссылку от ИП после подтверждения).
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-ink/55">
                    Это расчёт по расстоянию от {SHOP.shipFrom}. Точную цену и срок до вашего ПВЗ подтвердим в чате перед оплатой.
                  </p>
                </>
              )}
              </div>

              <label className="mt-5 flex items-start gap-3 text-[12px] leading-snug text-ink/70">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  aria-invalid={errors.consent && !consent}
                  className={`mt-0.5 h-5 w-5 shrink-0 accent-ink ${errors.consent && !consent ? 'outline outline-2 outline-red-500' : ''}`}
                />
                <span>
                  Принимаю условия{' '}
                  <a href={asset('oferta/')} target="_blank" rel="noopener" className="underline underline-offset-2">публичной оферты</a>{' '}
                  и даю согласие на обработку персональных данных по{' '}
                  <a href={asset('privacy/')} target="_blank" rel="noopener" className="underline underline-offset-2">политике конфиденциальности</a>
                </span>
              </label>

              {hasBags && <MarketplaceButtons />}
            </div>

            <div className="shrink-0 border-t border-ink/10 bg-white/70 px-6 pb-2.5 pt-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="min-w-0 text-[14px] font-medium">
                  {place && ship ? 'Итого (с доставкой)' : 'Итого (без доставки)'}
                  {discounted && <span className="ml-2 text-[11px] font-normal text-ink/50">скидка −{SHOP.discountPercent}% учтена</span>}
                </p>
                <p className="shrink-0 text-lg font-semibold tabular-nums">{place && ship ? `${approx}${rub(grandTotal)}` : rub(total)}</p>
              </div>
              {notice && <p role="alert" className="mt-1 text-[12px] leading-snug text-red-600">{notice}</p>}
              <button
                type="submit"
                disabled={paying}
                className="mt-1.5 h-[42px] w-full rounded-full bg-ink px-3 text-[14px] font-medium text-paper transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {manual ? 'Отправить заявку на точный расчёт' : !PAYMENTS_ENABLED ? 'Оформить заказ' : paying ? 'Переходим к оплате…' : 'Оплатить онлайн (Карта / СБП)'}
              </button>
              {online && (
                <p className="mt-1 text-center text-[10px] leading-tight text-ink/45">
                  Для оплаты картой на сайте может потребоваться браузер с российскими сертификатами Минцифры (например, Яндекс Браузер) или оплата через СБП
                </p>
              )}
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}

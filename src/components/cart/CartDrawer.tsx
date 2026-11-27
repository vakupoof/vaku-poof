'use client';

import { useEffect, useState } from 'react';
import { asset } from '@/lib/asset';
import { useCart, setCartOpen, changeQty, removeFromCart, rub, CartLine } from '@/lib/cart';
import { SHOP, DELIVERY, DeliveryId, MAX_URL, TELEGRAM_URL, whatsappUrl } from '@/config/shop';

function DeliveryIcon({ id }: { id: DeliveryId }) {
  if (id === 'cdek')
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#1ab248" />
        <path d="M12 13h13a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H12z" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="26" cy="28" r="3" fill="#fff" />
      </svg>
    );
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
  contact: string;
  region: string;
  city: string;
  address: string;
  delivery: string;
}) {
  const rows = p.lines.map(
    (l, i) => `${i + 1}. ${l.title}, ${l.colorName} — ${l.qty} шт. × ${rub(l.unitPrice)} = ${rub(l.qty * l.unitPrice)}`,
  );
  const out = ['Заказ с сайта Vaku Poof', '', ...rows, ''];
  if (p.discount > 0) {
    out.push(`Сумма без скидки: ${rub(p.subtotal)}`, `Скидка ${SHOP.discountPercent}% (от ${SHOP.discountFromQty} шт.): −${rub(p.discount)}`);
  }
  out.push(
    `Итого за товар: ${rub(p.total)}`,
    '',
    `ФИО получателя: ${p.name}`,
    `Контакт: ${p.contact}`,
    `Область / край / республика: ${p.region}`,
    `Город / населённый пункт: ${p.city}`,
    `Адрес ПВЗ или улица и дом: ${p.address}`,
    `Доставка: ${p.delivery}`,
    `Отправка из ${SHOP.shipFrom}: стоимость и срок доставки рассчитаем до оплаты`,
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

const field =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink';

export function CartDrawer() {
  const { open, lines, count, subtotal, discount, discounted, total } = useCart();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [region, setRegion] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [delivery, setDelivery] = useState<DeliveryId>('cdek');
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [order, setOrder] = useState<{ text: string; copied: boolean } | null>(null);
  const [recopied, setRecopied] = useState(false);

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = { name: !name.trim(), contact: !contact.trim(), region: !region.trim(), city: !city.trim(), address: !address.trim() };
    setErrors(err);
    if (Object.values(err).some(Boolean) || lines.length === 0) return;
    const text = buildOrderText({
      lines,
      subtotal,
      discount,
      total,
      name: name.trim(),
      contact: contact.trim(),
      region: region.trim(),
      city: city.trim(),
      address: address.trim(),
      delivery: DELIVERY.find((d) => d.id === delivery)!.name,
    });
    const copied = await copyText(text);
    setOrder({ text, copied });
    setRecopied(false);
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
                  Отправить в MAX
                </a>
                <p className="mt-2 text-center text-[12px] text-ink/55">Нажмите «Начать» в боте и вставьте скопированный заказ</p>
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
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-lg font-medium">В корзине пока пусто</p>
            <p className="max-w-[28ch] text-[14px] text-ink/55">Выберите модель и цвет в блоке «Цены» — и добавьте сумку в корзину.</p>
            <a href="#catalog" onClick={() => setCartOpen(false)} className="rounded-full bg-ink px-6 py-3 text-[14px] text-paper">
              К моделям
            </a>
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
                </p>
              )}
              {!discounted && (
                <p className="mt-4 rounded-xl bg-lime/40 px-4 py-3 text-[13px] leading-snug">
                  Добавьте ещё {SHOP.discountFromQty - count} сумку для скидки {SHOP.discountPercent}% на весь заказ
                </p>
              )}

              <div className="mt-7 space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">Данные для заказа</h3>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="ФИО полностью (как в паспорте для получения посылки)" aria-label="ФИО полностью (как в паспорте для получения посылки)" aria-invalid={errors.name} className={`${field} ${errors.name ? 'border-red-500' : ''}`} />
                <input value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="tel" placeholder="Телефон или контакт для связи" aria-label="Телефон или контакт для связи" aria-invalid={errors.contact} className={`${field} ${errors.contact ? 'border-red-500' : ''}`} />
                <input value={region} onChange={(e) => setRegion(e.target.value)} autoComplete="address-level1" placeholder="Область / край / республика" aria-label="Область / край / республика" aria-invalid={errors.region} className={`${field} ${errors.region ? 'border-red-500' : ''}`} />
                <input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" placeholder="Город / населённый пункт" aria-label="Город / населённый пункт" aria-invalid={errors.city} className={`${field} ${errors.city ? 'border-red-500' : ''}`} />
                <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Точный адрес ПВЗ или улица и дом" aria-label="Точный адрес ПВЗ или улица и дом" aria-invalid={errors.address} className={`${field} ${errors.address ? 'border-red-500' : ''}`} />
                {Object.values(errors).some(Boolean) && <p className="text-[13px] text-red-600">Заполните все поля</p>}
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
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-ink/10 bg-white/60 px-6 py-5">
              <dl className="space-y-1.5 text-[14px]">
                {discounted && (
                  <>
                    <div className="flex justify-between text-ink/60">
                      <dt>Сумма без скидки</dt>
                      <dd>{rub(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Скидка {SHOP.discountPercent}% (от {SHOP.discountFromQty} шт.)</dt>
                      <dd>−{rub(discount)}</dd>
                    </div>
                  </>
                )}
                <div className="flex justify-between pt-1 text-lg font-semibold">
                  <dt>К оплате за товар</dt>
                  <dd>{rub(total)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[12px] leading-snug text-ink/55">
                Оплата за товар — по СБП или картой (пришлём официальную ссылку от ИП после подтверждения).
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-ink/55">
                Отправка из {SHOP.shipFrom}. Перед оплатой мы предварительно рассчитаем стоимость и срок доставки до вашего ПВЗ и пришлём в чат вместе со ссылкой на оплату.
              </p>
              <button type="submit" className="mt-4 w-full rounded-full bg-ink py-4 text-[15px] font-medium text-paper transition-transform hover:scale-[1.02]">
                Оформить заказ
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}

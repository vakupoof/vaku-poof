/** Настройки продаж: контакты для приёма заказов, скидка, доставка. */
export const SHOP = {
  /** Телефон владельца в международном формате (только цифры). */
  phoneDigits: '79833202220',
  discountFromQty: 2,
  discountPercent: 5,
  shipFrom: 'Новосибирска',
} as const;

/**
 * MAX — личный профиль владельца (временно вместо бота `https://max.ru/id540128009310_bot`, который можно вернуть).
 * Telegram — бот. Текст заказа клиент вставляет из буфера обмена. WhatsApp — прямой чат, текст идёт в ?text=.
 */
export const MAX_URL = 'https://max.ru/u/f9LHodD0cOIp-9KlX66qovbflg-oaYD0k1D7gqk4rUKlT_WsiIsAqYrt4mU';
export const TELEGRAM_URL = 'https://t.me/vakupoof_bot';
export const WHATSAPP_URL = `https://wa.me/${SHOP.phoneDigits}`;
export const whatsappUrl = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

export const DELIVERY = [
  { id: 'yandex', name: 'Яндекс Доставка' },
  { id: 'wb', name: 'ПВЗ Wildberries (посылка)' },
  { id: 'ozon', name: 'ПВЗ Ozon (посылка)' },
] as const;

export type DeliveryId = (typeof DELIVERY)[number]['id'];

/** Карточки на маркетплейсах — только тихая строка внизу корзины (в блоке «Цены» ссылок на маркетплейсы нет). */
export const MARKETPLACE_LINKS = {
  wildberries: 'https://www.wildberries.ru/catalog/880921739/detail.aspx',
  ozon: 'https://www.ozon.ru/product/3814242402/',
} as const;

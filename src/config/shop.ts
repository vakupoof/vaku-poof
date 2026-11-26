/** Настройки продаж: контакты для приёма заказов, скидка, доставка. */
export const SHOP = {
  /** Телефон владельца в международном формате (только цифры). */
  phoneDigits: '79833202220',
  telegramUser: 'Tosssik',
  discountFromQty: 2,
  discountPercent: 5,
  deliveryHint: '250–450 ₽',
} as const;

export const MAX_URL = `https://max.ru/+${SHOP.phoneDigits}`;
export const whatsappUrl = (text: string) => `https://wa.me/${SHOP.phoneDigits}?text=${encodeURIComponent(text)}`;
export const telegramUrl = (text: string) => `https://t.me/${SHOP.telegramUser}?text=${encodeURIComponent(text)}`;

export const DELIVERY = [
  { id: 'cdek', name: 'СДЭК' },
  { id: 'yandex', name: 'Яндекс Доставка' },
  { id: 'post', name: 'Почта России' },
] as const;

export type DeliveryId = (typeof DELIVERY)[number]['id'];

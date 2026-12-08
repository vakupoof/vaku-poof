/**
 * Онлайн-оплата: запрос к функции в Yandex Cloud (папка yandex-pay/). Адрес задаётся при сборке
 * переменной NEXT_PUBLIC_PAYMENT_API_URL; это не секрет. Пока он пуст, оплата на сайте выключена.
 */
export const PAYMENT_API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || '').trim();
export const PAYMENTS_ENABLED = PAYMENT_API_URL.startsWith('https://');

export interface PaymentRequest {
  items: { productId: string; colorId: string; qty: number }[];
  place: { name: string; region: string; exact: boolean };
  delivery: string;
  shippingPrice: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  consent: boolean;
}

/** Возвращает ссылку на страницу оплаты банка или бросает ошибку с понятным текстом. */
export async function requestPayment(payload: PaymentRequest): Promise<string> {
  let data: { paymentUrl?: string; message?: string } = {};
  try {
    const res = await fetch(PAYMENT_API_URL, {
      method: 'POST',
      // text/plain — «простой» запрос без предварительного OPTIONS
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000),
    });
    data = await res.json();
  } catch {
    throw new Error('Не удалось связаться с банком. Проверьте интернет и попробуйте ещё раз.');
  }
  if (!data.paymentUrl?.startsWith('https://')) {
    throw new Error(data.message || 'Оплата сейчас недоступна. Попробуйте позже или напишите нам — контакты внизу страницы.');
  }
  return data.paymentUrl;
}

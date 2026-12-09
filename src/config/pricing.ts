/**
 * Цены — единственное место, где их нужно вписать.
 * null → на сайте показывается «Цена скоро».
 * Model S — 2 200 ₽, Model M — 2 500 ₽, пуф-органайзер — 1 800 ₽ (подтверждено владельцем).
 */
export const PRICES_RUB: Record<string, number | null> = {
  'model-s': 2200,
  'model-m': 2500,
  pouf: 1800,
};

export function formatPrice(modelId: string): string {
  const v = PRICES_RUB[modelId];
  if (v == null) return 'Цена скоро';
  return `${v.toLocaleString('ru-RU')} ₽`;
}

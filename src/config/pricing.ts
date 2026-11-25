/**
 * Цены — единственное место, где их нужно вписать.
 * null → на сайте показывается «Цена скоро».
 * Пример: 'model-s': 4990
 */
export const PRICES_RUB: Record<string, number | null> = {
  'model-s': null,
  'model-m': null,
  'model-l': null,
};

export function formatPrice(modelId: string): string {
  const v = PRICES_RUB[modelId];
  if (v == null) return 'Цена скоро';
  return `${v.toLocaleString('ru-RU')} ₽`;
}

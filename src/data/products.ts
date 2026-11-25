/**
 * Каталог Vaku Poof. Архитектура сразу на 3 модели (S / M / L).
 * Новые модели и цвета добавляются здесь — вёрстка не меняется.
 * Цены — в src/config/pricing.ts.
 */

export type ColorId = 'black' | 'khaki' | 'grey';

export interface ProductColor {
  id: ColorId;
  name: string;
  swatch: string;
  /** Базовые пути без суффикса размера/расширения: `<base>-800.webp` и т.д. */
  photos: string[];
}

export interface Product {
  id: 'model-s' | 'model-m' | 'model-l';
  name: string;
  volumeL: number | null;
  status: 'available' | 'soon' | 'placeholder';
  tagline: string;
  colors: ProductColor[];
}

const S = 'images/model-s';

export const SWATCH: Record<ColorId, string> = {
  black: '#1c1d1f',
  khaki: '#a8895a',
  grey: '#7b7d80',
};

export const products: Product[] = [
  {
    id: 'model-s',
    name: 'Model S',
    volumeL: 20,
    status: 'available',
    tagline: 'Ручная кладь и чемодан. Встроенный насос USB-C.',
    colors: [
      {
        id: 'black',
        name: 'Black',
        swatch: SWATCH.black,
        photos: [
          `${S}/black/model-s-black-01`,
          `${S}/black/model-s-black-02`,
          `${S}/black/model-s-black-03`,
          `${S}/black/model-s-black-04`,
        ],
      },
      {
        id: 'khaki',
        name: 'Khaki',
        swatch: SWATCH.khaki,
        photos: [
          `${S}/khaki/model-s-khaki-01`,
          `${S}/khaki/model-s-khaki-03`,
          `${S}/khaki/model-s-khaki-02`,
          `${S}/khaki/model-s-khaki-04`,
        ],
      },
    ],
  },
  {
    id: 'model-m',
    name: 'Model M',
    volumeL: 35,
    status: 'soon',
    tagline: 'Больше объёма для длинных поездок.',
    colors: [
      { id: 'black', name: 'Black', swatch: SWATCH.black, photos: [] },
      { id: 'grey', name: 'Grey', swatch: SWATCH.grey, photos: [] },
      { id: 'khaki', name: 'Khaki', swatch: SWATCH.khaki, photos: [] },
    ],
  },
  {
    id: 'model-l',
    name: 'Model L',
    volumeL: null,
    status: 'placeholder',
    tagline: 'Самая вместительная модель линейки.',
    colors: [],
  },
];

/** Технический паспорт Model S — цифры подтверждены владельцем (см. CLAUDE.md). */
export const modelSSpecs: [string, string][] = [
  ['Объём', '20 л'],
  ['Размеры', '43 × 26 × 18 см'],
  ['Вес', '200 г'],
  ['Материал', 'Нейлон рипстоп, водонепроницаемый и износостойкий'],
  ['Молния', 'Высокопрочная герметичная'],
  ['Насос', 'Встроенный электрический'],
  ['Включение', 'Удержание кнопки 2 секунды'],
  ['Зарядка', 'USB Type-C, световой индикатор'],
  ['Автономность', '20 использований от одного заряда'],
  ['Экономия места', 'До 50%'],
  ['Расцветки', 'Black, Khaki'],
];

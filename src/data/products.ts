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

/** Как отдавать фото модели: подготовленные ширины, пропорции и посадка в карточке. */
export interface ProductMedia {
  widths: [number, number];
  ratio: [number, number];
  imgClass: string;
}

export interface Product {
  id: 'model-s' | 'model-m';
  name: string;
  volumeL: number | null;
  status: 'available' | 'soon' | 'placeholder';
  tagline: string;
  media: ProductMedia;
  colors: ProductColor[];
}

const S = 'images/model-s';
const M = 'images/model-m';

export const SWATCH: Record<ColorId, string> = {
  black: '#1c1d1f',
  khaki: '#a8895a',
  grey: '#7b7d80',
};

export const products: Product[] = [
  {
    id: 'model-s',
    name: 'Model S',
    volumeL: 16,
    status: 'available',
    tagline: 'Ручная кладь и чемодан. Встроенный насос USB-C.',
    // фото Model S — горизонтальные 3:2, в карточке кадрируются по центру
    media: { widths: [800, 1600], ratio: [3, 2], imgClass: 'origin-bottom object-center scale-[0.9]' },
    colors: [
      {
        id: 'black',
        name: 'Чёрный',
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
        name: 'Коричневый',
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
    volumeL: 27,
    status: 'available',
    tagline: 'Больше объёма для длинных поездок и большого чемодана.',
    // фото Model M — готовые портреты 4:5 (бирка поставщика с фото удалена)
    media: { widths: [800, 1120], ratio: [4, 5], imgClass: 'object-center' },
    colors: [
      { id: 'black', name: 'Чёрный', swatch: SWATCH.black, photos: [`${M}/black/model-m-black-01`] },
      { id: 'grey', name: 'Серый', swatch: SWATCH.grey, photos: [`${M}/grey/model-m-grey-01`] },
      {
        id: 'khaki',
        name: 'Коричневый',
        swatch: SWATCH.khaki,
        photos: [`${M}/khaki/model-m-khaki-01`, `${M}/khaki/model-m-khaki-02`, `${M}/khaki/model-m-khaki-03`],
      },
    ],
  },
];

/**
 * Сравнение Model S и Model M (только отличающиеся параметры). Данные подтверждены владельцем:
 * насосы у обеих моделей идентичны (USB Type-C, удержание кнопки 2 с, 20 циклов от заряда).
 */
export interface CompareRow {
  label: string;
  s: string;
  m: string;
}

export const compareSpecs: CompareRow[] = [
  { label: 'Объём', s: '16 л', m: '27 л' },
  { label: 'Размеры (Д × Ш × В)', s: '43 × 25 × 15 см', m: '46 × 28 × 21 см' },
  { label: 'Вес', s: '200 г', m: '250 г' },
  { label: 'Расцветки', s: 'Чёрный, коричневый', m: 'Чёрный, серый, коричневый' },
];

/**
 * Сколько сумок влезает в чемодан размера S / M / L / XL после сжатия (рекомендации владельца). Размеры чемоданов — Д×Ш×В, см.
 * null — не влезет. Порядок: S, M, L, XL.
 */
export const SUITCASES = [
  { size: 'S', dims: '55×40×20' },
  { size: 'M', dims: '65×45×26' },
  { size: 'L', dims: '75×50×30' },
  { size: 'XL', dims: '80×55×32' },
] as const;
export const suitcaseFit: { label: string; s: (string | null)[]; m: (string | null)[] } = {
  label: 'Для какого чемодана',
  s: ['1–2 шт.', '2–3 шт.', '3–4 шт.', '4–5 шт.'],
  m: ['1 шт.', '1–2 шт.', '2–3 шт.', '3–4 шт.'],
};

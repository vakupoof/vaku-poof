/**
 * Каталог Vaku Poof. Архитектура сразу на 3 модели (S / M / L).
 * Новые модели и цвета добавляются здесь — вёрстка не меняется.
 * Цены — в src/config/pricing.ts.
 */

export type ColorId = 'black' | 'khaki' | 'grey' | 'chocolate' | 'cognac';

/** Тип товара: скидка −5% «от 2 шт.» считается отдельно для сумок и для пуфов. */
export type ProductCategory = 'bag' | 'pouf';

export interface ProductColor {
  id: ColorId;
  name: string;
  swatch: string;
  /** В наличии. false → в «Ценах» «Нет в наличии», кнопки покупки неактивны, в корзину цвет не добавить. */
  inStock: boolean;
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
  id: 'model-s' | 'model-m' | 'pouf';
  category: ProductCategory;
  name: string;
  volumeL: number | null;
  status: 'available' | 'soon' | 'placeholder';
  tagline: string;
  media: ProductMedia;
  colors: ProductColor[];
}

const S = 'images/model-s';
const M = 'images/model-m';
const P = 'images/pouf';

export const SWATCH: Record<ColorId, string> = {
  black: '#1c1d1f',
  khaki: '#a8895a',
  grey: '#7b7d80',
  chocolate: '#4a2c1e',
  cognac: '#b5602a',
};

/** Кадры пуфа цвета + общие кадры (студия, гостиная, балкон). */
function poufPhotos(color: string): string[] {
  return [`${P}/${color}/pouf-${color}-01`, `${P}/${color}/pouf-${color}-02`, `${P}/common/pouf-common-01`, `${P}/common/pouf-common-02`, `${P}/common/pouf-common-03`];
}

/** Характеристики пуфа-органайзера (даны владельцем; больше ничего не придумываем). */
export const POUF_SPECS = {
  volumeL: 120,
  size: '50 × 50 × 45 см',
  heightCm: 45,
  maxLoadKg: 130,
  material: 'износостойкая мебельная экокожа',
  folded: '24 × 19 × 12 см',
  foldedWeight: '1 кг',
  kit: 'чехол-органайзер без наполнителя',
  fill: 'одеялами, подушками, одеждой, игрушками',
} as const;

export const products: Product[] = [
  {
    id: 'model-s',
    category: 'bag',
    name: 'Model S',
    volumeL: 20,
    status: 'available',
    tagline: 'Ручная кладь и чемодан. Встроенный насос USB-C.',
    // фото Model S — горизонтальные 3:2, в карточке кадрируются по центру
    media: { widths: [800, 1600], ratio: [3, 2], imgClass: 'origin-bottom object-center scale-[0.9]' },
    colors: [
      {
        id: 'black',
        name: 'Чёрный',
        swatch: SWATCH.black, inStock: false, // чёрная Model S закончилась (09.12.2026)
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
        swatch: SWATCH.khaki, inStock: true,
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
    category: 'bag',
    name: 'Model M',
    volumeL: 35,
    status: 'available',
    tagline: 'Больше объёма для длинных поездок и большого чемодана.',
    // фото Model M — готовые портреты 4:5 (бирка поставщика с фото удалена)
    media: { widths: [800, 1120], ratio: [4, 5], imgClass: 'object-center' },
    colors: [
      { id: 'black', name: 'Чёрный', swatch: SWATCH.black, inStock: true, photos: [`${M}/black/model-m-black-01`] },
      { id: 'grey', name: 'Серый', swatch: SWATCH.grey, inStock: true, photos: [`${M}/grey/model-m-grey-01`] },
      {
        id: 'khaki',
        name: 'Коричневый',
        swatch: SWATCH.khaki, inStock: true,
        photos: [`${M}/khaki/model-m-khaki-01`, `${M}/khaki/model-m-khaki-02`, `${M}/khaki/model-m-khaki-03`],
      },
    ],
  },
  {
    id: 'pouf',
    category: 'pouf',
    name: 'Пуф-органайзер',
    volumeL: 120,
    status: 'available',
    tagline: 'Пуф для интерьера и хранения из мебельной экокожи.',
    // кадры 3:4 (896×1200); первые два — чистые кадры цвета, дальше общие. Инфографики на сайт не берём.
    media: { widths: [800, 896], ratio: [3, 4], imgClass: 'object-cover' },
    colors: [
      { id: 'chocolate', name: 'Шоколадный', swatch: SWATCH.chocolate, inStock: true, photos: poufPhotos('chocolate') },
      { id: 'black', name: 'Чёрный', swatch: SWATCH.black, inStock: true, photos: poufPhotos('black') },
      { id: 'cognac', name: 'Коньячный', swatch: SWATCH.cognac, inStock: true, photos: poufPhotos('cognac') },
    ],
  },
];

/** Каталог по типам: на главной — только вакуумные сумки, пуфы — на /pouf. */
export const bags = products.filter((p) => p.category === 'bag');
export const pouf = products.find((p) => p.id === 'pouf')!;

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
  { label: 'Объём', s: '20 л', m: '35 л' },
  { label: 'Размеры (Д × Ш × В)', s: '43 × 26 × 18 см', m: '50 × 35 × 20 см' },
  { label: 'Вес', s: '200 г', m: '250 г' },
  { label: 'Расцветки', s: 'Чёрный, коричневый', m: 'Чёрный, серый, коричневый' },
];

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
  id: 'model-s' | 'model-m' | 'model-l';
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
    volumeL: 20,
    status: 'available',
    tagline: 'Ручная кладь и чемодан. Встроенный насос USB-C.',
    // фото Model S — горизонтальные 3:2, в карточке кадрируются по центру
    media: { widths: [800, 1600], ratio: [3, 2], imgClass: 'object-center scale-[1.08]' },
    colors: [
      {
        id: 'black',
        name: 'Black 20',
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
        name: 'Khaki 20',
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
    status: 'available',
    tagline: 'Больше объёма для длинных поездок и большого чемодана.',
    // фото Model M — готовые портреты 4:5 (бирка поставщика с фото удалена)
    media: { widths: [800, 1120], ratio: [4, 5], imgClass: 'object-center' },
    colors: [
      { id: 'black', name: 'Black 35', swatch: SWATCH.black, photos: [`${M}/black/model-m-black-01`] },
      { id: 'grey', name: 'Grey 35', swatch: SWATCH.grey, photos: [`${M}/grey/model-m-grey-01`] },
      {
        id: 'khaki',
        name: 'Khaki 35',
        swatch: SWATCH.khaki,
        photos: [`${M}/khaki/model-m-khaki-01`, `${M}/khaki/model-m-khaki-02`, `${M}/khaki/model-m-khaki-03`],
      },
    ],
  },
  {
    id: 'model-l',
    name: 'Model L',
    volumeL: null,
    status: 'placeholder',
    tagline: 'Самая вместительная модель линейки.',
    media: { widths: [800, 1600], ratio: [3, 2], imgClass: 'object-center' },
    colors: [],
  },
];

export type SpecRow = [string, string];

/** Технический паспорт Model S — цифры подтверждены владельцем (см. CLAUDE.md). */
export const modelSSpecs: SpecRow[] = [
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
  ['Расцветки', 'Black 20, Khaki 20'],
];

/**
 * Model M — значения сняты с материалов производителя (инфографика, видео).
 * НЕ подтверждены владельцем: габариты 50 × 35 × 20 см дают ровно 35 л (проверка объёма сходится),
 * вес 200 г на инфографике совпадает с Model S — требуют уточнения.
 */
export const modelMSpecs: SpecRow[] = [
  ['Объём', '35 л'],
  ['Размеры', '50 × 35 × 20 см'],
  ['Вес', '200 г'],
  ['Материал', 'Нейлон, водонепроницаемый и износостойкий'],
  ['Молния', 'Высокопрочная герметичная'],
  ['Насос', 'Встроенный электрический, автоматическое сжатие'],
  ['Вместимость', '≈14 футболок, ≈6 худи или ≈3 куртки'],
  ['Экономия места', 'До 50%'],
  ['Расцветки', 'Black 35, Grey 35, Khaki 35'],
];

/** Показывать пометку «данные уточняются» у параметров Model M. */
export const MODEL_M_SPECS_PRELIMINARY = true;

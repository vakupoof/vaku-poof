import { asset } from '@/lib/asset';

interface Props {
  /** Путь без суффикса: images/model-s/black/model-s-black-01 → *-800/-1600 .webp/.jpg */
  base: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Две подготовленные ширины (по умолчанию 800 и 1600). */
  widths?: [number, number];
  /** Пропорции для width/height (чтобы не было скачков вёрстки). */
  ratio?: [number, number];
  /**
   * Заполнить родителя целиком (родитель должен быть `relative` с заданной высотой/aspect).
   * Не зависит от height:100% — надёжно во всех браузерах, включая Safari.
   */
  fill?: boolean;
}

/** Статический экспорт: оптимизации next/image нет, размеры подготовлены заранее. */
export function Picture({
  base,
  alt,
  sizes = '100vw',
  className,
  imgClassName,
  priority,
  widths = [800, 1600],
  ratio = [3, 2],
  fill,
}: Props) {
  const [w1, w2] = widths;
  const src = (w: number, ext: string) => asset(`${base}-${w}.${ext}`);
  const pictureCls = fill ? `absolute inset-0 block ${className ?? ''}` : `block ${className ?? ''}`;
  const imgCls = fill
    ? `absolute inset-0 h-full w-full object-cover ${imgClassName ?? ''}`
    : (imgClassName ?? 'h-full w-full object-cover');
  return (
    <picture className={pictureCls}>
      <source type="image/webp" srcSet={`${src(w1, 'webp')} ${w1}w, ${src(w2, 'webp')} ${w2}w`} sizes={sizes} />
      <img
        src={src(w1, 'jpg')}
        srcSet={`${src(w1, 'jpg')} ${w1}w, ${src(w2, 'jpg')} ${w2}w`}
        sizes={sizes}
        alt={alt}
        width={w2}
        height={Math.round((w2 * ratio[1]) / ratio[0])}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={imgCls}
      />
    </picture>
  );
}

import { asset } from '@/lib/asset';

interface Props {
  /** Путь без суффикса: images/model-s/black/model-s-black-01 → *-800/-1600 .webp/.jpg */
  base: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /**
   * Заполнить родителя целиком (родитель должен быть `relative` с заданной высотой/aspect).
   * Не зависит от height:100% — надёжно во всех браузерах, включая Safari.
   */
  fill?: boolean;
}

/** Статический экспорт: оптимизации next/image нет, размеры подготовлены заранее. */
export function Picture({ base, alt, sizes = '100vw', className, imgClassName, priority, fill }: Props) {
  const src = (w: number, ext: string) => asset(`${base}-${w}.${ext}`);
  const pictureCls = fill ? `absolute inset-0 block ${className ?? ''}` : `block ${className ?? ''}`;
  const imgCls = fill
    ? `absolute inset-0 h-full w-full object-cover ${imgClassName ?? ''}`
    : (imgClassName ?? 'h-full w-full object-cover');
  return (
    <picture className={pictureCls}>
      <source type="image/webp" srcSet={`${src(800, 'webp')} 800w, ${src(1600, 'webp')} 1600w`} sizes={sizes} />
      <img
        src={src(800, 'jpg')}
        srcSet={`${src(800, 'jpg')} 800w, ${src(1600, 'jpg')} 1600w`}
        sizes={sizes}
        alt={alt}
        width={1600}
        height={1066}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={imgCls}
      />
    </picture>
  );
}

import { asset } from '@/lib/asset';

interface Props {
  /** Путь без суффикса: images/model-s/black/model-s-black-01 → *-800/-1600 .webp/.jpg */
  base: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/** Статический экспорт: оптимизации next/image нет, размеры подготовлены заранее. */
export function Picture({ base, alt, sizes = '100vw', className, imgClassName, priority }: Props) {
  const src = (w: number, ext: string) => asset(`${base}-${w}.${ext}`);
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={`${src(800, 'webp')} 800w, ${src(1600, 'webp')} 1600w`} sizes={sizes} />
      <img
        src={src(800, 'jpg')}
        srcSet={`${src(800, 'jpg')} 800w, ${src(1600, 'jpg')} 1600w`}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={imgClassName ?? 'h-full w-full object-cover'}
      />
    </picture>
  );
}

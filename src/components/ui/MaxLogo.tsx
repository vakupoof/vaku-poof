import { asset } from '@/lib/asset';

/** Официальный логотип мессенджера MAX (public/images/icons/max-logo-{64,96}.{webp,png}). */
export function MaxLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <picture className={`inline-block shrink-0 ${className}`}>
      <source
        type="image/webp"
        srcSet={`${asset('images/icons/max-logo-64.webp')} 1x, ${asset('images/icons/max-logo-96.webp')} 2x`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset('images/icons/max-logo-96.png')}
        srcSet={`${asset('images/icons/max-logo-64.png')} 1x, ${asset('images/icons/max-logo-96.png')} 2x`}
        alt=""
        width={96}
        height={96}
        aria-hidden
        className="h-full w-full"
      />
    </picture>
  );
}

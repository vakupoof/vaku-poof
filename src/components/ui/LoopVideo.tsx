'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';

/**
 * Зацикленный беззвучный фрагмент. Грузится, только когда блок рядом с экраном,
 * и ставится на паузу, когда уходит. muted + playsInline обязательны для iOS.
 * При prefers-reduced-motion — без автозапуска: постер + кнопки управления.
 */
export function LoopVideo({
  name,
  label,
  className,
  priority,
}: {
  name: string;
  label: string;
  className?: string;
  /** Первый экран: грузить сразу, не ждать появления в зоне видимости. */
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(!!priority);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          if (!reduced) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced) v.pause();
    else if (load) v.play().catch(() => {});
  }, [load, reduced]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={reduced}
      preload={reduced ? 'metadata' : 'none'}
      poster={asset(`video/${name}-poster.webp`)}
      aria-label={label}
    >
      {load && (
        <>
          <source src={asset(`video/${name}.webm`)} type="video/webm" />
          <source src={asset(`video/${name}.mp4`)} type="video/mp4" />
        </>
      )}
    </video>
  );
}

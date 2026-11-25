'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';

/**
 * Зацикленный беззвучный фрагмент. Грузится, только когда блок рядом с экраном,
 * и ставится на паузу, когда уходит. muted + playsInline обязательны для iOS.
 */
export function LoopVideo({ name, label, className }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (load) ref.current?.play().catch(() => {});
  }, [load]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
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

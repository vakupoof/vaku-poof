'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Picture } from '@/components/ui/Picture';

function Fallback({ loading }: { loading?: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative w-[min(70vw,520px)]">
        <Picture
          base="images/model-s/black/model-s-black-01"
          alt="Vaku Poof Model S, Black"
          sizes="520px"
          className="mix-blend-multiply"
          priority
        />
        {loading && (
          <p className="absolute inset-x-0 -bottom-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
            Загружаем 3D…
          </p>
        )}
      </div>
    </div>
  );
}

// R3F не рендерится на сервере — только на клиенте.
const BagScene = dynamic(() => import('./BagScene'), {
  ssr: false,
  loading: () => <Fallback loading />,
});

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function HeroCanvas({ stage }: { stage: React.RefObject<HTMLElement | null> }) {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setWebgl(hasWebGL()), []);

  // Пауза рендера, когда сцена за пределами экрана
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [stage]);

  return (
    <div ref={box} className="absolute inset-0">
      {webgl === null ? <Fallback loading /> : webgl ? <BagScene active={active} /> : <Fallback />}
    </div>
  );
}

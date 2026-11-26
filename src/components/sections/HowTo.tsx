import { LoopVideo } from '@/components/ui/LoopVideo';
import { Picture } from '@/components/ui/Picture';

type Step = { n: string; title: string; model: string } & (
  | { video: string; label: string }
  | { photo: string }
);

/**
 * Четыре шага — клипы чередуются по моделям: там, где механизм виден нагляднее.
 * Шаги 1 и 3 — Model M (35 л), шаг 2 — Model S (20 л), шаг 4 — фото крышки Model S.
 */
const STEPS: Step[] = [
  { n: '01', title: 'Откройте и положите вещи', model: 'Model M · 35 л', video: 'model-m-step-1-fill', label: 'Вещи кладут в открытую сумку' },
  { n: '02', title: 'Плотно застегните молнию', model: 'Model S · 20 л', video: 'model-s-step-2-zip', label: 'Герметичная молния застёгивается' },
  { n: '03', title: 'Удерживайте кнопку насоса 2 секунды', model: 'Model M · 35 л', video: 'model-m-step-3-pump', label: 'Нажатие кнопки встроенного насоса, сумка сжимается' },
  { n: '04', title: 'После сжатия закройте крышку', model: 'Model S · 20 л', photo: 'images/model-s/black/model-s-black-pump-03' },
];

export function HowTo() {
  return (
    <section id="how" className="bg-bone py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="max-w-[16ch]">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Как это работает</p>
          <h2 className="mt-3 text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Четыре шага
          </h2>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.n} data-reveal className={i % 2 === 1 ? 'lg:mt-16' : ''}>
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-white">
                {'video' in s ? (
                  <LoopVideo name={s.video} label={s.label} className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <Picture
                    base={s.photo}
                    alt={s.title}
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                    fill
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur">
                  {s.model}
                </span>
              </div>
              <div className="mt-5 flex gap-4">
                <span className="font-mono text-sm text-ink/40">{s.n}</span>
                <p className="text-lg font-medium leading-snug tracking-tight">{s.title}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

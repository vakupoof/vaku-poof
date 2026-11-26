import { LoopVideo } from '@/components/ui/LoopVideo';
import { Picture } from '@/components/ui/Picture';

type Step =
  | { n: string; title: string; video: string; label: string }
  | { n: string; title: string; photo: string };

const STEPS: Step[] = [
  { n: '01', title: 'Откройте и положите вещи', video: 'model-s-step-1-fill', label: 'Вещи кладут в открытую сумку' },
  { n: '02', title: 'Плотно застегните молнию', video: 'model-s-step-2-zip', label: 'Герметичная молния застёгивается' },
  { n: '03', title: 'Удерживайте кнопку насоса 2 секунды', video: 'model-s-compress', label: 'Нажатие кнопки встроенного насоса' },
  { n: '04', title: 'После сжатия закройте крышку', photo: 'images/model-s/black/model-s-black-pump-03' },
];

/** Четыре шага: короткие зацикленные клипы (шаги 1–3) и фото крышки (шаг 4). */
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

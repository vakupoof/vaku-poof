import { asset } from '@/lib/asset';
import { LoopVideo } from '@/components/ui/LoopVideo';

type Step = { n: string; title: string; video: string; label: string };

/** Пять шагов — на всех клипах одна и та же коричневая Model M (35 л) из одного видео. */
const STEPS: Step[] = [
  { n: '01', title: 'Откройте и положите вещи', video: 'model-m-step-1-fill', label: 'Вещи кладут в открытую сумку' },
  { n: '02', title: 'Плотно застегните молнию', video: 'model-m-step-2-zip', label: 'Герметичная молния застёгивается до упора' },
  { n: '03', title: 'Удерживайте кнопку насоса 2 секунды', video: 'model-m-step-3-pump', label: 'Нажатие кнопки встроенного насоса, сумка сжимается' },
  { n: '04', title: 'После сжатия закройте крышку', video: 'model-m-step-4-done', label: 'Сжатая сумка с закрытым клапаном' },
  { n: '05', title: 'Положите сжатую сумку в чемодан или рюкзак', video: 'model-m-step-5-pack', label: 'Сжатые коричневые сумки Vaku Poof Model M укладывают в чемодан' },
];

export function HowTo() {
  return (
    <section id="how" className="bg-bone py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
          <p className="inline-block rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper">
            5 шагов
          </p>
          <h2 className="mt-5 max-w-[14ch] text-[clamp(2.8rem,7vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
            Как это работает
          </h2>
          </div>
          <figure className="w-full max-w-[220px] shrink-0">
            <picture>
              <source srcSet={asset('images/scenes/model-s-plane-scene.webp')} type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('images/scenes/model-s-plane-scene.jpg')}
                alt="Пассажир в салоне самолёта достаёт вещи из сумки с насосом"
                width={385}
                height={566}
                loading="lazy"
                className="block h-auto w-full rounded-[22px]"
              />
            </picture>
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">Ручная кладь</figcaption>
          </figure>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.n} data-reveal className={i % 2 === 1 ? 'lg:mt-12' : ''}>
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-white">
                <LoopVideo name={s.video} label={s.label} className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur">
                  Model M · 35 л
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

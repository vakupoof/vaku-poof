import { Picture } from '@/components/ui/Picture';

const STEPS = [
  { n: '01', title: 'Откройте и положите вещи', photo: 'images/model-s/black/model-s-black-pack-02' },
  { n: '02', title: 'Плотно застегните молнию', photo: 'images/model-s/black/model-s-black-vacuum-02' },
  { n: '03', title: 'Удерживайте кнопку насоса 2 секунды', photo: 'images/model-s/black/model-s-black-pump-01' },
  { n: '04', title: 'После сжатия закройте крышку', photo: 'images/model-s/black/model-s-black-pump-03' },
];

export function HowTo() {
  return (
    <section id="how" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Четыре шага
          </h2>
          <p className="max-w-[36ch] text-ink/60">Без инструкции на десяти страницах. Сжатие занимает меньше времени, чем сборка чемодана.</p>
        </div>
        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} data-reveal className="overflow-hidden rounded-3xl bg-bone">
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <Picture base={s.photo} alt={s.title} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="block h-full" />
              </div>
              <div className="flex gap-4 p-5">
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

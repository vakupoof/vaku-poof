import { LoopVideo } from '@/components/ui/LoopVideo';
import { Picture } from '@/components/ui/Picture';

/** Водозащита: короткий зацикленный фрагмент водного теста из видео. */
export function WaterTest() {
  return (
    <section id="water" className="bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div className="mx-auto w-full max-w-[560px] lg:mx-0">
          {/* только телефон: заголовок и подпись над видео */}
          <div className="mb-6 md:hidden">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/45">Водозащита</p>
            <h2 className="mt-2 text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em]">Вода остаётся снаружи</h2>
            <p className="mt-2 text-[15px] text-paper/60">Сумку можно облить — вещи остаются сухими.</p>
          </div>
          <div data-clip className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-black">
            <div data-clip-inner className="absolute inset-0">
              <LoopVideo
                name="model-s-water-test"
                label="Тест: сумку Vaku Poof обливают водой"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div data-reveal>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-paper/45 md:block">Водозащита</p>
          <h2 className="mt-3 hidden max-w-[12ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em] md:block">
            Вода остаётся снаружи
          </h2>
          <p className="mt-5 hidden max-w-[44ch] text-paper/60 md:block">
            Водонепроницаемый нейлон рипстоп и герметичная молния. Сумку можно облить — вещи внутри остаются сухими.
          </p>
          <ul className="mt-10 hidden gap-3 sm:grid-cols-3 md:grid">
            {[
              ['Нейлон рипстоп', 'водонепроницаемый и водоотталкивающий'],
              ['Герметичная молния', 'вода и пыль не проникают внутрь'],
              ['Защищённый клапан', 'крышка закрывает насос и держит вакуум'],
            ].map(([v, l]) => (
              <li key={v} className="rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                <p className="text-lg font-semibold leading-tight tracking-tight">{v}</p>
                <p className="mt-2 hidden text-[12px] leading-snug text-paper/50 md:block">{l}</p>
              </li>
            ))}
          </ul>
          <figure className="overflow-hidden rounded-2xl ring-1 ring-white/10 md:mt-6">
            <div className="relative aspect-[3/2]">
              <Picture
                base="images/model-s/black/model-s-black-material-01"
                alt="Нейлон рипстоп крупным планом: капли воды скатываются с поверхности"
                sizes="(min-width: 1024px) 40vw, 92vw"
                fill
              />
            </div>
            <figcaption className="bg-white/[0.05] px-4 py-3 text-[12px] text-paper/55">
              <span className="md:hidden">Водонепроницаемая ткань: капли скатываются</span>
              <span className="hidden md:inline">Нейлон рипстоп: капли скатываются с поверхности</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

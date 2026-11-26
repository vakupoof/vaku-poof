import { LoopVideo } from '@/components/ui/LoopVideo';
import { asset } from '@/lib/asset';
import { Picture } from '@/components/ui/Picture';

/** Водозащита: короткий зацикленный фрагмент водного теста из видео. */
export function WaterTest() {
  return (
    <section id="water" className="bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div className="mx-auto w-full max-w-[560px] lg:mx-0">
        <div data-clip className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-black">
          <div data-clip-inner className="absolute inset-0">
            <LoopVideo
              name="model-s-water-test"
              label="Тест: сумку Vaku Poof обливают водой"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
          <figure className="mt-5 overflow-hidden rounded-2xl ring-1 ring-white/10">
            <picture>
              <source srcSet={asset('images/scenes/model-s-rain-scene.webp')} type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('images/scenes/model-s-rain-scene.jpg')}
                alt="Мокрая сумка с насосом в руках у туриста под дождём в лесу"
                width={765}
                height={410}
                loading="lazy"
                className="block h-auto w-full"
              />
            </picture>
          </figure>
        </div>

        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/45">Водозащита</p>
          <h2 className="mt-3 max-w-[12ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Вода остаётся снаружи
          </h2>
          <p className="mt-5 max-w-[44ch] text-paper/60">
            Водонепроницаемый нейлон рипстоп и герметичная молния. Сумку можно облить — вещи внутри остаются сухими.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ['Нейлон рипстоп', 'водонепроницаемый и водоотталкивающий'],
              ['Герметичная молния', 'вода и пыль не проникают внутрь'],
              ['Защищённый клапан', 'крышка закрывает насос и держит вакуум'],
            ].map(([v, l]) => (
              <li key={v} className="rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                <p className="text-lg font-semibold leading-tight tracking-tight">{v}</p>
                <p className="mt-2 text-[12px] leading-snug text-paper/50">{l}</p>
              </li>
            ))}
          </ul>
          <figure className="mt-6 overflow-hidden rounded-2xl ring-1 ring-white/10">
            <div className="relative aspect-[3/2]">
              <Picture
                base="images/model-s/black/model-s-black-material-01"
                alt="Нейлон рипстоп крупным планом: капли воды скатываются с поверхности"
                sizes="(min-width: 1024px) 40vw, 92vw"
                fill
              />
            </div>
            <figcaption className="bg-white/[0.05] px-4 py-3 text-[12px] text-paper/55">
              Нейлон рипстоп: капли скатываются с поверхности
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

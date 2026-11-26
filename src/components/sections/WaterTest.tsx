import { LoopVideo } from '@/components/ui/LoopVideo';

/** Водозащита: короткий зацикленный фрагмент водного теста из видео. */
export function WaterTest() {
  return (
    <section id="water" className="bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div
          data-clip
          className="relative mx-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-black lg:mx-0"
        >
          <div data-clip-inner className="absolute inset-0">
            <LoopVideo
              name="model-s-water-test"
              label="Тест: сумку Vaku Poof обливают водой"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/45">Водозащита</p>
          <h2 className="mt-3 max-w-[12ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Вода остаётся снаружи
          </h2>
          <p className="mt-5 max-w-[44ch] text-paper/60">
            Водонепроницаемый нейлон рипстоп и герметичная молния. Сумку можно облить — вещи внутри остаются сухими.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {[
              ['200 г', 'вес всей сумки'],
              ['2×', 'больше вещей'],
              ['20', 'циклов от заряда'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                <dd className="text-2xl font-semibold tracking-tight md:text-3xl">{v}</dd>
                <dt className="mt-1 text-[12px] text-paper/50">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

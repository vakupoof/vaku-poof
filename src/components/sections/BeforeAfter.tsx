import { Picture } from '@/components/ui/Picture';

/**
 * «Было → стало»: стопка вещей и результат в чемодане, ниже — ключевые цифры.
 * Много воздуха — это спокойный второй экран после Hero.
 */
export function BeforeAfter() {
  return (
    <section id="story" className="bg-paper py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="text-center">
          <h2 className="mx-auto max-w-[17ch] text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Стопка вещей — в один аккуратный блок
          </h2>
        </div>

        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-2 md:gap-8">
          <figure data-reveal>
            <div data-clip className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-white">
              <div data-clip-inner className="absolute inset-0">
                <Picture
                  base="images/model-s/hero/model-s-hero-before"
                  widths={[640, 1080]}
                  ratio={[3, 4]}
                  alt="Стопка вещей и сумка Vaku Poof до вакуума"
                  sizes="(min-width: 768px) 46vw, 92vw"
                  fill
                  imgClassName="object-[50%_32%]"
                />
              </div>
              <figcaption className="absolute left-5 top-5 rounded-full bg-paper/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] backdrop-blur">
                До
              </figcaption>
            </div>
            <p className="mt-5 text-lg font-medium tracking-tight">Всё сразу не помещается</p>
          </figure>

          <figure data-reveal className="md:mt-24">
            <div data-clip className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-white">
              <div data-clip-inner className="absolute inset-0">
                <Picture
                  base="images/model-s/black/model-s-black-suitcase-03"
                  ratio={[3, 2]}
                  alt="Сжатая сумка Vaku Poof в чемодане, сверху остаётся место для вещей"
                  sizes="(min-width: 768px) 46vw, 92vw"
                  fill
                  imgClassName="object-[50%_55%]"
                />
              </div>
              <figcaption className="absolute left-5 top-5 rounded-full bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper">
                После
              </figcaption>
            </div>
            <p className="mt-5 text-lg font-medium tracking-tight">Сумка на дне, сверху — место для остального</p>
          </figure>
        </div>

        <dl className="mx-auto mt-28 grid max-w-[980px] grid-cols-1 gap-10 text-center sm:grid-cols-3 md:mt-40">
          <div data-reveal>
            <dd data-count="50" data-prefix="−" data-suffix="%" className="text-[clamp(3rem,6vw,5.2rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
              −50%
            </dd>
            <dt className="mt-3 text-ink/55">объёма</dt>
          </div>
          <div data-reveal>
            <dd data-count="200" data-suffix=" г" className="text-[clamp(3rem,6vw,5.2rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
              200 г
            </dd>
            <dt className="mt-3 text-ink/55">вес сумки</dt>
          </div>
          <div data-reveal>
            <dd className="text-[clamp(3rem,6vw,5.2rem)] font-semibold leading-none tracking-[-0.05em]">20 л</dd>
            <dt className="mt-3 text-ink/55">43 × 26 × 18 см</dt>
          </div>
        </dl>
      </div>
    </section>
  );
}

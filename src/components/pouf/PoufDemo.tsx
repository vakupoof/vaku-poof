import { LoopVideo } from '@/components/ui/LoopVideo';

/** Короткий ролик (≈1,5 МБ): грузится только при подходе к блоку, постер — общий кадр с балкона. */
export function PoufDemo() {
  return (
    <section id="demo" className="bg-ink py-20 text-paper md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)] lg:gap-20">
        <div data-reveal className="mx-auto w-full max-w-[460px] lg:order-2 lg:mx-0">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[32px] bg-black/40 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
            <LoopVideo
              dir="videos/pouf"
              name="pouf-demo"
              label="Пуф-органайзер: как наполнить чехол вещами и пользоваться пуфом"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div data-reveal className="lg:order-1">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Куда убрать
            <span className="block text-paper/45">куртки и пледы?</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-paper/65">
            Наполните чехол одеялами, подушками или одеждой. Получится удобный пуф, который выдерживает до 130 кг.
          </p>
        </div>
      </div>
    </section>
  );
}

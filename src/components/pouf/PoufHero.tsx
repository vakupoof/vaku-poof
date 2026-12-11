import { Picture } from '@/components/ui/Picture';
import { POUF_SPECS } from '@/data/products';
import { formatPrice } from '@/config/pricing';

const P = 'images/pouf/common/pouf-common-02';

/** Первый экран /pouf: пуф 2 в 1 для интерьера и хранения. Без лишнего — подробности ниже. */
export function PoufHero() {
  return (
    <section id="hero" className="hero-bg relative overflow-hidden pb-16 pt-44 md:pb-24 md:pt-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,5.4fr)_minmax(0,5fr)] lg:gap-16">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-paper">
            Пуф-органайзер · 2 в 1
          </p>
          <h1 className="mt-6 text-[clamp(2.4rem,4.6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Пуф для интерьера
            <span className="block text-ink/40">и хранения на {POUF_SPECS.volumeL}&nbsp;л</span>
          </h1>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-ink/60 md:text-lg">
            Износостойкая мебельная экокожа выдерживает до {POUF_SPECS.maxLoadKg}&nbsp;кг. Без насоса: это чехол-органайзер, который вы наполняете сами.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#buy" className="rounded-full bg-ink px-8 py-4 text-[15px] font-medium text-paper transition-transform hover:scale-[1.03]">
              Выбрать цвет
            </a>
            <p className="rounded-full bg-lime px-5 py-2.5 text-xl font-bold tabular-nums text-ink">{formatPrice('pouf')}</p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[520px] overflow-hidden rounded-[36px] bg-white shadow-[0_50px_100px_-40px_rgba(14,14,15,0.45)] lg:ml-auto lg:mr-0">
          <Picture
            base={P}
            alt="Пуф-органайзер из экокожи в светлой гостиной"
            widths={[800, 896]}
            ratio={[3, 4]}
            sizes="(min-width: 1024px) 40vw, 100vw"
            fill
            priority
          />
        </div>
      </div>
    </section>
  );
}

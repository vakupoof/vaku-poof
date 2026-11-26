import { Picture } from '@/components/ui/Picture';

const NOTES = [
  {
    title: 'Тугой ход — это норма',
    text: 'Первое время молния открывается и закрывается туго. Это показатель герметичности, а не брак.',
  },
  {
    title: 'Застёгивайте до упора',
    text: 'Чтобы вакуум сработал и держал воздух, замок нужно плотно застегнуть до самого конца. Тяните за анатомический Т-пуллер — он удобно ложится в руку.',
  },
];

const SHORT = [
  {
    text: 'В первые разы молния открывается и закрывается туго — это норма и признак полной герметичности, а не брак.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12l4 4 10-10" />
      </svg>
    ),
  },
  {
    text: 'Для срабатывания вакуума застёгивайте молнию плотно до самого упора за Т-пуллер.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 12h12M12 7l5 5-5 5M20 5v14" />
      </svg>
    ),
  },
];

/** Памятка про герметичную молнию: почему она тугая и как правильно закрывать. */
export function ZipperNote() {
  return (
    <section id="zipper" className="bg-paper py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div data-reveal className="order-2 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Памятка</p>
          <h2 className="mt-3 max-w-[14ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Герметичная молния
          </h2>
          <ul className="mt-6 grid gap-3 md:hidden">
            {SHORT.map((n) => (
              <li key={n.text} className="flex items-start gap-4 rounded-2xl bg-ink px-4 py-4 text-paper">
                <span className="mt-0.5 shrink-0 text-lime">{n.icon}</span>
                <span className="text-[15px] leading-snug">{n.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 hidden max-w-[42ch] text-ink/60 md:block">Две вещи, которые стоит знать, чтобы сумка держала вакуум.</p>
          <ol className="mt-10 hidden divide-y divide-ink/10 border-y border-ink/10 md:block">
            {NOTES.map((n, i) => (
              <li key={n.title} className="flex gap-5 py-6">
                <span className="mt-1 font-mono text-[12px] text-ink/40">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight">{n.title}</h3>
                  <p className="mt-2 max-w-[46ch] leading-relaxed text-ink/60">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-clip className="relative order-1 aspect-[3/2] w-full overflow-hidden rounded-[28px] bg-ink lg:order-2">
          <div data-clip-inner className="absolute inset-0">
            <Picture
              base="images/model-s/black/model-s-black-zip-01"
              widths={[800, 1600]}
              ratio={[3, 2]}
              alt="Анатомический Т-пуллер герметичной молнии Vaku Poof Model S, крупный план"
              sizes="(min-width: 1024px) 52vw, 92vw"
              fill
            />
          </div>
        </div>
      </div>
    </section>
  );
}

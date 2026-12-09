import { Picture } from '@/components/ui/Picture';
import { POUF_SPECS } from '@/data/products';

const ic = {
  viewBox: '0 0 24 24',
  className: 'h-7 w-7',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const BENEFITS = [
  {
    title: 'Место в шкафу',
    text: `Вмещает до ${POUF_SPECS.volumeL} л вещей: одеяла, подушки, одежду, игрушки. Всё убрано и под рукой.`,
    icon: (
      <svg {...ic}>
        <path d="M4 5h16v14H4zM12 5v14M9.500 11.500v1.500M14.500 11.500v1.500" />
      </svg>
    ),
  },
  {
    title: 'Прочная экокожа',
    text: `Износостойкая мебельная экокожа легко протирается и выдерживает нагрузку до ${POUF_SPECS.maxLoadKg} кг.`,
    icon: (
      <svg {...ic}>
        <path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6l7-3Z" />
        <path d="m9 12 2.200 2.200L15.500 10" />
      </svg>
    ),
  },
  {
    title: 'Складывается компактно',
    text: `Пустой чехол занимает ${POUF_SPECS.folded} и весит ${POUF_SPECS.foldedWeight}: его легко отправить и убрать до наполнения.`,
    icon: (
      <svg {...ic}>
        <path d="M4 9l8-5 8 5v9l-8 4-8-4V9ZM4 9l8 4 8-4M12 13v9" />
      </svg>
    ),
  },
];

const SCENES = [
  { base: 'images/pouf/common/pouf-common-03', alt: 'Наполнение пуфа-органайзера вещами на балконе', label: 'Убрать вещи со всей квартиры' },
  { base: 'images/pouf/common/pouf-common-01', alt: 'Три пуфа-органайзера: шоколадный, чёрный и коньячный', label: 'Три цвета под ваш интерьер' },
];

/** Преимущества и сценарии. Только факты владельца: объём, нагрузка, размеры, вес, комплектация. */
export function PoufBenefits() {
  return (
    <section id="benefits" className="bg-paper py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal>
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">Пуф и шкаф в одном</h2>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {BENEFITS.map((b) => (
            <article key={b.title} data-reveal className="rounded-3xl bg-bone p-6 md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-paper">{b.icon}</div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{b.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5">
          {SCENES.map((s) => (
            <figure key={s.base} data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white md:aspect-[3/2]">
              <Picture base={s.base} alt={s.alt} widths={[800, 896]} ratio={[3, 4]} sizes="(min-width: 768px) 50vw, 100vw" fill imgClassName="object-cover object-center" />
              <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-paper/90 px-4 py-3 text-[15px] font-medium backdrop-blur-md sm:right-auto">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

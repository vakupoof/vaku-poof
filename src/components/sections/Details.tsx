import { Picture } from '@/components/ui/Picture';

const CARDS = [
  {
    photo: 'images/model-s/black/model-s-black-pump-01',
    kicker: 'Насос',
    title: 'Встроенный электронасос',
    text: 'Кнопка включения и порт USB Type-C спрятаны под закручивающейся крышкой. Удерживайте 2 секунды — и насос работает сам. Аккумулятор 1000 мАч (3,7 Вт·ч) — можно брать в ручную кладь.',
    spec: '1000 мАч · 20 использований',
    wide: true,
  },
  {
    photo: 'images/model-s/black/model-s-black-pump-02',
    kicker: 'Зарядка',
    title: 'USB Type-C и индикатор',
    text: 'Заряжается тем же кабелем, что и телефон. Световой индикатор показывает зарядку.',
    spec: 'USB-C',
  },
  {
    photo: 'images/model-s/black/model-s-black-zip-01',
    kicker: 'Молния',
    title: 'Герметичная молния',
    text: 'Высокопрочная водонепроницаемая молния держит вакуум, пока вы в пути.',
    spec: 'Водонепроницаемая',
  },
  {
    photo: 'images/model-s/black/model-s-black-material-01',
    kicker: 'Материал',
    title: 'Нейлон рипстоп',
    text: 'Водонепроницаемый и износостойкий. Капли скатываются с поверхности.',
    spec: '200 г',
  },
  {
    photo: 'images/model-s/black/model-s-black-pump-03',
    kicker: 'Крышка',
    title: 'Закрыл — и вакуум держится',
    text: 'После сжатия крышка закручивается обратно и защищает насос.',
    spec: 'Крышка на ремешке',
  },
];

/** Карточки материалов и деталей в духе Bellroy. */
export function Details() {
  return (
    <section id="details" className="bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-[16ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Детали, которые делают вакуум простым
          </h2>
          <p className="max-w-[38ch] text-paper/60">
            Никаких внешних насосов, пылесосов и пакетов. Всё, что нужно для сжатия, уже встроено в сумку.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {CARDS.map((c, i) => (
            <article
              key={c.title}
              data-reveal
              className={`group flex flex-col overflow-hidden rounded-3xl bg-white/[0.04] ring-1 ring-white/10 ${
                i === 0 ? 'md:col-span-4 md:row-span-2' : i >= 3 ? 'md:col-span-3' : 'md:col-span-2'
              }`}
            >
              {/* relative + гарантированная высота: фото не схлопывается ни в одном браузере */}
              <div
                className={`relative overflow-hidden bg-white/[0.03] ${
                  i === 0 ? 'aspect-[4/3] md:aspect-auto md:min-h-[420px] md:flex-1' : 'aspect-[16/10]'
                }`}
              >
                <Picture
                  base={c.photo}
                  alt={c.title}
                  sizes={i === 0 ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 768px) 30vw, 100vw'}
                  fill
                  imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/45">{c.kicker}</p>
                  <p className="font-mono text-[11px] text-lime">{c.spec}</p>
                </div>
                <h3 className="mt-3 text-xl font-medium tracking-tight md:text-2xl">{c.title}</h3>
                <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-paper/60">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

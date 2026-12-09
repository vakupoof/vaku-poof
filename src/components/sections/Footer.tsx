import { asset } from '@/lib/asset';

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 md:px-10">
        <div className="border-t border-white/10 pt-10">
          <p className="text-[clamp(3rem,13vw,11rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-paper/90">
            Vaku Poof
          </p>
          <div className="mt-10 flex flex-col justify-between gap-4 text-sm text-paper/50 md:flex-row">
            <p>Вакуумные сумки со встроенным электронасосом и пуфы-органайзеры из экокожи.</p>
            <a
              href="https://instagram.com/vaku_poof"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 hover:text-lime"
            >
              Instagram @vaku_poof
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href={asset('oferta/')} className="text-paper/80 underline underline-offset-4 hover:text-lime">Публичная оферта</a>
            <a href={asset('privacy/')} className="text-paper/80 underline underline-offset-4 hover:text-lime">Политика конфиденциальности</a>
          </div>
          {/* реквизиты — самый низ подвала, рядом с копирайтом */}
          <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-paper/70 md:flex-row md:items-baseline md:text-sm">
            <p>ИП Горобец Антон Игоревич · ИНН: 540128009310 · ОГРНИП: 321547600138191</p>
            <p className="text-paper/50">© {new Date().getFullYear()} Vaku Poof</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

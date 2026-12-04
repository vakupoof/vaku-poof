export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 md:px-10">
        <div className="border-t border-white/10 pt-10">
          <div className="mb-10 text-[15px] leading-relaxed text-paper/85 md:text-base">
            <p className="font-medium text-paper">ИП Горобец Антон Игоревич</p>
            <p className="mt-1">ИНН: 540128009310 · ОГРНИП: 321547600138191</p>
          </div>
          <p className="text-[clamp(3rem,13vw,11rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-paper/90">
            Vaku Poof
          </p>
          <div className="mt-10 flex flex-col justify-between gap-4 text-sm text-paper/50 md:flex-row">
            <p>Вакуумные сумки со встроенным электронасосом.</p>
            <a
              href="https://instagram.com/vaku_poof"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 hover:text-lime"
            >
              Instagram @vaku_poof
            </a>
            <p>© {new Date().getFullYear()} Vaku Poof</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

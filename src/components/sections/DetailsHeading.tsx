/** Общий заголовок для технических блоков: насос, водозащита, молния. */
export function DetailsHeading() {
  return (
    <section id="details" className="bg-paper pb-12 pt-24 md:pb-16 md:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Устройство сумки</p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">Детали</h2>
        </div>
      </div>
    </section>
  );
}

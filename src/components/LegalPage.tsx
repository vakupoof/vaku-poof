import { asset } from '@/lib/asset';

export const SELLER = {
  name: 'ИП Горобец Антон Игоревич',
  inn: '540128009310',
  ogrnip: '321547600138191',
  email: 'catcat.1990@mail.ru',
  phone: '+7 (983) 320-22-20',
  site: 'https://vakupoof.ru',
};

export interface LegalSection {
  title: string;
  items: string[];
}

/** Простая читаемая страница документа (оферта, политика). */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-10 md:py-16">
      <a href={asset('')} className="text-sm text-ink/60 underline underline-offset-4 hover:text-ink">← Vaku Poof</a>
      <h1 className="mt-6 text-[clamp(1.8rem,5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h1>
      <p className="mt-5 text-[15px] leading-relaxed text-ink/70">{intro}</p>
      {sections.map((s, i) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-lg font-semibold tracking-tight">{i + 1}. {s.title}</h2>
          {s.items.map((t, k) => (
            <p key={k} className="mt-3 text-[15px] leading-relaxed text-ink/70">{i + 1}.{k + 1}. {t}</p>
          ))}
        </section>
      ))}
      <section className="mt-10 border-t border-ink/10 pt-6 text-[14px] leading-relaxed text-ink/60">
        <p className="font-medium text-ink">{SELLER.name}</p>
        <p>ИНН: {SELLER.inn} · ОГРНИП: {SELLER.ogrnip}</p>
        <p>Email: {SELLER.email} · Телефон: {SELLER.phone}</p>
      </section>
    </main>
  );
}

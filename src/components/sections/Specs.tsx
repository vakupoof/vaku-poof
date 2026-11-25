import { modelSSpecs } from '@/data/products';
import { Picture } from '@/components/ui/Picture';

export function Specs() {
  return (
    <section id="specs" className="bg-paper py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-2 md:px-10">
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">Технический паспорт</p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">Model S · 20 л</h2>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <div className="aspect-square overflow-hidden rounded-3xl bg-white">
              <Picture base="images/model-s/black/model-s-black-02" alt="Model S Black" sizes="25vw" className="block h-full" imgClassName="h-full w-full scale-[1.3] object-cover" />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl bg-white">
              <Picture base="images/model-s/khaki/model-s-khaki-02" alt="Model S Khaki" sizes="25vw" className="block h-full" imgClassName="h-full w-full scale-[1.3] object-cover" />
            </div>
          </div>
        </div>
        <dl data-reveal className="divide-y divide-ink/10 border-y border-ink/10 self-end">
          {modelSSpecs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[1fr_1.4fr] gap-6 py-4">
              <dt className="text-ink/50">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

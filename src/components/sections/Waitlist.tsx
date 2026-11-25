'use client';

import { FormEvent, useState } from 'react';
import { products } from '@/data/products';
import { setUi, useUi } from '@/lib/store';

const KEY = 'vaku-waitlist';

/**
 * Лист ожидания. В прототипе заявка хранится ТОЛЬКО в localStorage этого браузера
 * (никаких внешних сервисов). Для реального сбора контактов позже подключим,
 * например, Telegram-бота или Яндекс Формы — оба работают в России без VPN.
 */
export function Waitlist() {
  const model = useUi((s) => s.waitlistModel);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]');
      list.push({ email, model, at: new Date().toISOString() });
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      /* хранилище недоступно — в прототипе просто показываем подтверждение */
    }
    setDone(true);
  };

  return (
    <section id="waitlist" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <h2 data-reveal className="max-w-[14ch] text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Узнайте первыми о новых моделях
          </h2>
          <div data-reveal className="min-w-0">
            {done ? (
              <p className="rounded-2xl bg-white/5 p-6 text-lg">
                Готово — вы в листе ожидания {products.find((p) => p.id === model)?.name}.
              </p>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <div role="radiogroup" aria-label="Модель" className="flex gap-2">
                  {products.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={model === p.id}
                      onClick={() => setUi({ waitlistModel: p.id })}
                      className="rounded-full border border-white/15 px-4 py-2 text-sm transition-colors aria-checked:border-lime aria-checked:bg-lime aria-checked:text-ink"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="wl-email" className="sr-only">Электронная почта</label>
                  <input
                    id="wl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ваш e-mail"
                    className="min-w-0 flex-1 rounded-full border border-white/15 bg-transparent px-5 py-3.5 outline-none placeholder:text-paper/35 focus:border-lime"
                  />
                  <button type="submit" className="rounded-full bg-lime px-6 py-3.5 font-medium text-ink transition-opacity hover:opacity-90">
                    Записаться
                  </button>
                </div>
                <p className="font-mono text-[11px] text-paper/35">Прототип: заявка сохраняется только в этом браузере.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

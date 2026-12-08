'use client';

import { useEffect, useState } from 'react';
import { clearCart } from '@/lib/cart';

/** Возврат со страницы банка: ?payment=success|fail&order=VP-… */
export function PaymentResult() {
  const [result, setResult] = useState<{ ok: boolean; order: string } | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const status = q.get('payment');
    if (status !== 'success' && status !== 'fail') return;
    const order = (q.get('order') || '').replace(/[^A-Z0-9-]/gi, '').slice(0, 45);
    setResult({ ok: status === 'success', order });
    if (status === 'success') clearCart();
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  if (!result) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-ink/60 px-5" role="dialog" aria-modal="true" aria-label="Результат оплаты">
      <div className="w-full max-w-[420px] rounded-3xl bg-paper p-7 text-ink shadow-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">{result.ok ? 'Спасибо за заказ!' : 'Оплата не прошла'}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
          {result.ok
            ? 'Как только банк подтвердит оплату, электронный чек придёт на ваш email, а мы свяжемся с вами и отправим посылку.'
            : 'Деньги не списаны или вернутся банком. Попробуйте ещё раз или выберите СБП. Если не получится, напишите нам — контакты внизу страницы.'}
        </p>
        {result.order && <p className="mt-3 font-mono text-[12px] text-ink/50">Номер заказа: {result.order}</p>}
        <button type="button" onClick={() => setResult(null)} className="mt-6 h-11 w-full rounded-full bg-ink text-[15px] font-medium text-paper">
          Понятно
        </button>
      </div>
    </div>
  );
}

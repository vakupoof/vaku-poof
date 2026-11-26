import { SHOP, MAX_URL } from '@/config/shop';

const EMAIL = 'catcat.1990@mail.ru';
const PHONES = [
  { label: '+7 (983) 320-22-20', href: 'tel:+79833202220' },
  { label: '+7 (913) 769-87-52', href: 'tel:+79137698752' },
];

type IconId = 'max' | 'whatsapp' | 'telegram' | 'instagram';

function Icon({ id }: { id: IconId }) {
  const common = { viewBox: '0 0 40 40', className: 'h-9 w-9 shrink-0', 'aria-hidden': true } as const;
  if (id === 'max')
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="max-grad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2fb7ff" />
            <stop offset="0.55" stopColor="#4a5cf2" />
            <stop offset="1" stopColor="#9a3df0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#max-grad)" />
        {/* белое облачко диалога с хвостиком-вырезом внизу слева */}
        <path d="M20 8.5c-6.3 0-11 4.5-11 10.4 0 3 1.1 5.6 3.2 7.5.1 1.2-.4 2.6-1.6 3.8-.3.3-.1.8.3.8 2.4 0 4.2-.7 5.4-1.6 1.2.4 2.4.5 3.7.5 6.3 0 11-4.5 11-10.5S26.300 8.500 20 8.500Z" fill="#fff" />
        <circle cx="15.200" cy="19.200" r="1.900" fill="#4a5cf2" />
        <circle cx="20" cy="19.200" r="1.900" fill="#6a4cf2" />
        <circle cx="24.800" cy="19.200" r="1.900" fill="#8a45f0" />
      </svg>
    );
  if (id === 'whatsapp')
    return (
      <svg {...common}>
        <rect width="40" height="40" rx="11" fill="#25a244" />
        <path d="M20 9.5a10.500 10.500 0 0 0-9 15.800L9.500 30.500l5.400-1.400A10.500 10.500 0 1 0 20 9.500Z" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinejoin="round" />
        <path d="M16.400 15.400c.4-.7 1-.7 1.400-.2l1 1.600c.2.400 0 .8-.3 1.100-.4.300-.4.600-.1 1 .8 1.300 1.900 2.200 3.200 2.800.4.200.7 0 1-.4.300-.4.700-.5 1.100-.3l1.600 1c.5.300.5.900 0 1.500-.9 1.100-2.300 1.400-4 .6a11 11 0 0 1-5.600-5.500c-.6-1.200-.3-2.300.7-3.200Z" fill="#fff" />
      </svg>
    );
  if (id === 'telegram')
    return (
      <svg {...common}>
        <rect width="40" height="40" rx="11" fill="#2a9bd8" />
        <path d="M29.500 11 9.800 18.700c-.9.400-.8 1.100-.1 1.300l4.900 1.600 1.900 5.800c.2.600.4.700.9.200l2.700-2.500 4.900 3.700c.9.500 1.500.2 1.800-.9l3.200-15.400c.3-1.300-.5-1.800-1.500-1.400Zm-3.600 3.500-9.600 8.700-.4 4-1.600-5.100 11.600-7.600Z" fill="#fff" fillRule="evenodd" />
      </svg>
    );
  return (
    <svg {...common}>
      <defs>
        <linearGradient id="ig-grad" x1="4" y1="38" x2="36" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fdc468" />
          <stop offset="0.35" stopColor="#f0533d" />
          <stop offset="0.7" stopColor="#c2288f" />
          <stop offset="1" stopColor="#6a4ad8" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#ig-grad)" />
      <rect x="10.500" y="10.500" width="19" height="19" rx="5.500" fill="none" stroke="#fff" strokeWidth="2.200" />
      <circle cx="20" cy="20" r="4.500" fill="none" stroke="#fff" strokeWidth="2.200" />
      <circle cx="25.800" cy="14.200" r="1.300" fill="#fff" />
    </svg>
  );
}

const SOCIALS: { id: IconId; name: string; href: string }[] = [
  { id: 'max', name: 'MAX', href: MAX_URL },
  { id: 'whatsapp', name: 'WhatsApp', href: `https://wa.me/${SHOP.phoneDigits}` },
  { id: 'telegram', name: 'Telegram', href: `https://t.me/${SHOP.telegramUser}` },
  { id: 'instagram', name: '@vaku_poof', href: 'https://instagram.com/vaku_poof' },
];

export function Contacts() {
  return (
    <section id="contacts" className="bg-paper py-12 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 border-t border-ink/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-10">
            <h2 className="text-2xl font-semibold tracking-tight">Контакты</h2>
            <div className="flex flex-col gap-1 text-[16px] font-medium">
              <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
              <div className="flex flex-wrap gap-x-5">
                {PHONES.map((p) => (
                  <a key={p.href} href={p.href} className="hover:underline">{p.label}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[14px] font-medium transition-transform hover:scale-[1.03]"
              >
                <Icon id={s.id} />
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

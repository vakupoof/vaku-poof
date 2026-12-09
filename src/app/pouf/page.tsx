import type { Metadata } from 'next';
import { Header } from '@/components/sections/Header';
import { PoufHero } from '@/components/pouf/PoufHero';
import { PoufBuy } from '@/components/pouf/PoufBuy';
import { PoufBenefits } from '@/components/pouf/PoufBenefits';
import { PoufDemo } from '@/components/pouf/PoufDemo';
import { PoufFaq, FAQ } from '@/components/pouf/PoufFaq';
import { Delivery } from '@/components/sections/Delivery';
import { Contacts } from '@/components/sections/Contacts';
import { Footer } from '@/components/sections/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { PaymentResult } from '@/components/PaymentResult';
import { Snowfall } from '@/components/Snowfall';
import { NewYearBar } from '@/components/NewYearBar';
import { PRICES_RUB } from '@/config/pricing';

const URL = 'https://vakupoof.ru/pouf/';
const TITLE = 'Пуф-органайзер из экокожи 120 л — Vaku Poof';
const DESCRIPTION =
  'Пуф-органайзер для хранения из износостойкой мебельной экокожи: 120 л, до 130 кг, 50 × 50 × 45 см. Три цвета, чехол без наполнителя. 1 800 ₽, скидка −5% от 2 шт. Доставка из Новосибирска.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: URL,
    siteName: 'Vaku Poof',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: 'https://vakupoof.ru/og-image.jpg', width: 1200, height: 630, alt: 'Vaku Poof' }],
  },
};

/** Структурированные данные для поиска: товар, цена, вопросы. Только факты со страницы. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Пуф-органайзер из мебельной экокожи, 120 л',
      description: DESCRIPTION,
      brand: { '@type': 'Brand', name: 'Vaku Poof' },
      image: ['https://vakupoof.ru/images/pouf/common/pouf-common-02-896.jpg'],
      url: URL,
      offers: { '@type': 'Offer', priceCurrency: 'RUB', price: String(PRICES_RUB.pouf), availability: 'https://schema.org/InStock', url: URL },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function PoufPage() {
  return (
    <>
      <Header active="pouf" />
      {/* сезонный декор (src/config/season.ts), как на главной */}
      <NewYearBar href="#buy" goods="пуфов" />
      <Snowfall />
      <main>
        <PoufHero />
        <PoufBuy />
        <PoufBenefits />
        <PoufDemo />
        <PoufFaq />
        <Delivery />
        <Contacts />
      </main>
      <Footer />
      <CartDrawer />
      <PaymentResult />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

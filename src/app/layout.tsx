import type { Metadata, Viewport } from 'next';
// Шрифты — локально из npm (@fontsource), с кириллицей. Никаких Google Fonts.
import '@fontsource-variable/inter-tight';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';

/** Публичный адрес сайта (GitHub Pages). Мессенджеры лучше всего читают абсолютные ссылки на превью. */
const SITE_URL = 'https://vakupoof.github.io/vaku-poof/';
const OG_IMAGE = `${SITE_URL}og-image.jpg`;
const TITLE = 'Vaku Poof — вакуумные сумки со встроенным насосом';
const DESCRIPTION =
  'Вакуумные сумки со встроенным USB-C насосом: Model S (16 л) и Model M (27 л). Одно нажатие — и вещи занимают до 50% меньше места в чемодане. Скидка −5% от 2 сумок.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: 'Vaku Poof',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Vaku Poof — вакуумные сумки Model S и Model M' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: '#efece6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

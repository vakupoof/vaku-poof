import type { Metadata, Viewport } from 'next';
// Шрифты — локально из npm (@fontsource), с кириллицей. Никаких Google Fonts.
import '@fontsource-variable/inter-tight';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'Vaku Poof — вакуумная сумка со встроенным насосом',
  description:
    'Vaku Poof Model S: 20 л, 43×26×18 см, 200 г. Встроенный электронасос USB-C — удерживайте кнопку 2 секунды, и вещи занимают до 50% меньше места.',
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

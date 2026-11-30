// Статический экспорт под GitHub Pages.
// Свой домен vakupoof.ru → basePath пустой (корень). NEXT_PUBLIC_BASE_PATH нужен только для размещения в подпапке (github.io/<repo>/).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
};

export default nextConfig;

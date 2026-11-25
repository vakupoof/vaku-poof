// Статический экспорт под GitHub Pages.
// NEXT_PUBLIC_BASE_PATH задаётся в CI (например, "/vaku-poof"); локально — пусто.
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

/**
 * Все пути к файлам из public/ идут только через этот хелпер.
 * next/image (unoptimized), <video>, useGLTF и т.п. НЕ добавляют basePath сами,
 * поэтому без него на username.github.io/vaku-poof медиа дадут 404.
 */
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

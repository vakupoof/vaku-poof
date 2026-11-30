/**
 * Все пути к файлам из public/ идут только через этот хелпер.
 * next/image (unoptimized), <video>, useGLTF и т.п. НЕ добавляют basePath сами,
 * поэтому без него при размещении в подпапке (github.io/<repo>/, basePath) медиа дадут 404. На vakupoof.ru basePath пустой.
 */
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

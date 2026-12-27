/** Public base path, set in next.config.ts: empty on Vercel, /Portfolio-Sayem on GitHub Pages. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) =>
  `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

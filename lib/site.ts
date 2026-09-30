export const SITE_NAME = "Pixelated Princesses of Chaos";
export const SITE_DESCRIPTION =
  "Honest Steam game reviews, screenshots and recommendations from a chaotic curator covering RPGs, indies and gloriously cursed games.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || null;

export function getSiteUrl(path: string) {
  if (!SITE_URL) return path;

  return new URL(path, `${SITE_URL}/`).toString();
}

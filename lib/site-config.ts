/**
 * Used for share previews, canonical links and the sitemap. If the site moves
 * to another domain, set NEXT_PUBLIC_SITE_URL or change this fallback.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adejul.netlify.app";

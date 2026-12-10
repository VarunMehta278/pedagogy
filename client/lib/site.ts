/*
 * The site's public address, used for absolute URLs in metadata,
 * the sitemap and robots.txt.
 *
 * SITE_URL can be set explicitly (e.g. once a custom domain is added).
 * Otherwise Vercel's own production domain is used, and localhost in
 * development. Server-only: none of these are NEXT_PUBLIC_.
 */
export const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_NAME = "Pedagogy";

export const SITE_DESCRIPTION =
  "Event management for colleges: online registration, QR check-in, judging, results and certificates anyone can verify — in one place.";

/* Where server code can reach the API (for the sitemap and event previews). */
export const SERVER_API_URL = (() => {
  const proxy = process.env.API_PROXY_TARGET?.replace(/\/+$/, "");
  if (proxy) return `${proxy}/api`;
  const pub = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
  return /^https?:\/\//.test(pub) ? pub : null;
})();

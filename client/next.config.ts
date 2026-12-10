import type { NextConfig } from "next";

/* ------------------------------------------------------------------
 * 1. No secrets in the browser bundle
 *
 * Next.js copies every NEXT_PUBLIC_* variable that the code uses into
 * the JavaScript sent to every visitor. Only the API's address belongs
 * there. The build stops if a NEXT_PUBLIC_ variable looks like a key,
 * so a service-role key or JWT secret can't be published by accident.
 * ------------------------------------------------------------------ */
const SECRET_LOOKING = /(SECRET|SERVICE_ROLE|PRIVATE|PASSWORD|JWT)/i;
const KEY_LOOKING = /(TOKEN|_KEY$)/i;

const publicVars = Object.keys(process.env).filter((name) =>
  name.startsWith("NEXT_PUBLIC_")
);

const leakedPublicVars = publicVars.filter((name) => SECRET_LOOKING.test(name));

if (leakedPublicVars.length > 0) {
  throw new Error(
    `Refusing to build: ${leakedPublicVars.join(", ")} would be exposed to ` +
      "every visitor. Remove the NEXT_PUBLIC_ prefix or delete the variable."
  );
}

// Keys meant to be public (e.g. a Supabase anon key) only warn — but
// this app uses none, so any that exist are leftovers worth deleting.
const keyLikePublicVars = publicVars.filter((name) => KEY_LOOKING.test(name));

if (keyLikePublicVars.length > 0) {
  console.warn(
    `Warning: ${keyLikePublicVars.join(", ")} is set but not used by the app. ` +
      "Delete it so it can never end up in the browser bundle."
  );
}

/* ------------------------------------------------------------------
 * 2. Same-site API proxy (HTTPS only)
 *
 * In production the site is on vercel.app and the API on onrender.com.
 * A login cookie set by a different site is a third-party cookie,
 * which Safari (every iPhone browser) and Firefox block. When
 * API_PROXY_TARGET is set, /api/* is forwarded to the API so the
 * cookie is first-party. Set NEXT_PUBLIC_API_URL to "/api" with it.
 * ------------------------------------------------------------------ */
const apiTarget = process.env.API_PROXY_TARGET?.replace(/\/+$/, "");

if (
  apiTarget &&
  !apiTarget.startsWith("https://") &&
  !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(apiTarget)
) {
  throw new Error(
    `API_PROXY_TARGET must use https:// (got "${apiTarget}"). ` +
      "Logins and passwords travel through this connection."
  );
}

/* ------------------------------------------------------------------
 * 3. Security headers on every page
 *
 * HSTS makes browsers use HTTPS for this site for two years, even if
 * someone types http://. upgrade-insecure-requests turns any leftover
 * http:// image or request on a page into https://. Camera stays
 * allowed for this site only — the QR scanner needs it.
 * ------------------------------------------------------------------ */
const isProduction = process.env.NODE_ENV === "production";

const securityHeaders = [
  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ]
    : []),
  {
    key: "Content-Security-Policy",
    value: [
      ...(isProduction ? ["upgrade-insecure-requests"] : []),
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  /*
   * Event and profile photos are links to images on any https host.
   * Vercel resizes and re-encodes them (AVIF/WebP) via next/image.
   */
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24,
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async rewrites() {
    if (!apiTarget) return [];

    return [
      {
        source: "/api/:path*",
        destination: `${apiTarget}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

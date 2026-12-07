import type { NextConfig } from "next";

/*
 * Same-site API proxy.
 *
 * In production the site is on vercel.app and the API on onrender.com.
 * A login cookie set by a *different* site is a third-party cookie,
 * which Safari (every browser on iPhone) and Firefox block — users
 * would log in and instantly appear logged out.
 *
 * When API_PROXY_TARGET is set (on Vercel), /api/* on the website is
 * forwarded to the API, so the browser only ever talks to one site and
 * the cookie is first-party. Set NEXT_PUBLIC_API_URL to "/api" with it.
 * Locally, leave both unset and nothing changes.
 */
const apiTarget = process.env.API_PROXY_TARGET?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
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

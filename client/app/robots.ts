import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/*
 * Public pages may be indexed; signed-in workspaces and the API may
 * not. (Those pages also send noindex, in case a link leaks.)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/faculty/",
          "/student/",
          "/judge/",
          "/volunteer/",
          "/profile",
          "/dashboard",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

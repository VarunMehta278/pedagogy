import type { MetadataRoute } from "next";

import { SERVER_API_URL, SITE_URL } from "@/lib/site";

// Rebuilt at most once an hour, so new events appear without a deploy.
export const revalidate = 3600;

type PublicEvent = { id: string; created_at?: string | null };

/*
 * Published events come from the API. If it is asleep or unreachable
 * the sitemap still lists the static pages rather than failing.
 */
async function publishedEvents(): Promise<PublicEvent[]> {
  if (!SERVER_API_URL) return [];

  try {
    const response = await fetch(`${SERVER_API_URL}/events`, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.events) ? data.events : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = (
    [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/events`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/register`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/login`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/verify`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    ] as const
  ).map((page) => ({ ...page, lastModified: now }));

  const events = (await publishedEvents()).map((event) => ({
    url: `${SITE_URL}/events/${event.id}`,
    lastModified: event.created_at ? new Date(event.created_at) : now,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...events];
}

import type { Metadata } from "next";

import { SERVER_API_URL } from "@/lib/site";

type EventSummary = {
  title?: string;
  description?: string | null;
  category?: string;
  event_date?: string;
  venue?: string;
  image_url?: string | null;
};

/*
 * When an event link is shared (e.g. on the class WhatsApp group) the
 * preview shows the event's own title, date and venue instead of the
 * generic site card. If the API is slow or the event is private, the
 * generic card is used — a preview must never hold the page up.
 */
async function loadEvent(id: string): Promise<EventSummary | null> {
  if (!SERVER_API_URL) return null;

  try {
    const response = await fetch(`${SERVER_API_URL}/events/${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(2500),
      next: { revalidate: 300 },
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.event ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = await loadEvent(id);

  if (!event?.title) {
    return { title: "Event", alternates: { canonical: `/events/${id}` } };
  }

  const date = event.event_date
    ? new Date(`${event.event_date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const summary = [event.category, date, event.venue].filter(Boolean).join(" · ");
  const description =
    (event.description?.trim().slice(0, 150) || "Register on Pedagogy and get your QR event pass.") +
    (summary ? ` — ${summary}` : "");

  return {
    title: event.title,
    description,
    alternates: { canonical: `/events/${id}` },
    openGraph: {
      title: event.title,
      description,
      url: `/events/${id}`,
      ...(event.image_url?.startsWith("https://")
        ? { images: [{ url: event.image_url, alt: event.title }] }
        : {}),
    },
    twitter: { title: event.title, description },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

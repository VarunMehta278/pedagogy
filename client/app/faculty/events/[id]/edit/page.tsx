"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { CalendarX2 } from "lucide-react";

import EventForm, { type EventFormInitial } from "@/components/events/EventForm";
import FacultyNavigation from "@/components/layout/FacultyNavigation";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { loginPathFor } from "@/lib/auth";
import { friendlyError } from "@/lib/errors";
import { useRoleGuard } from "@/hooks/use-role-guard";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

/* A stored timestamp → the "YYYY-MM-DDTHH:mm" a datetime-local input wants, in local time. */
function toLocalInput(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

type ApiEvent = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  venue: string;
  registration_deadline: string | null;
  participant_limit: number | null;
  rules: string | null;
  image_url: string | null;
  participation_type?: "individual" | "team" | null;
  min_team_size?: number | null;
  max_team_size?: number | null;
};

export default function EditEventPage() {
  useRoleGuard(["faculty", "admin"]);

  const params = useParams<{ id: string }>();
  const eventId = Array.isArray(params.id) ? params.id[0] : params.id;
  const router = useRouter();

  const [initial, setInitial] = useState<EventFormInitial | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(async () => {
    setError("");
    setNotFound(false);

    try {
      const response = await fetch(`${API_URL}/events/${eventId}`, {
        credentials: "include",
      });

      if (response.status === 401) {
        router.replace(loginPathFor(window.location.pathname));
        return;
      }

      if (response.status === 404) {
        setNotFound(true);
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.event) {
        throw new Error(data.message || "Unable to load this event");
      }

      const event: ApiEvent = data.event;

      setInitial({
        form: {
          title: event.title ?? "",
          description: event.description ?? "",
          category: event.category ?? "Hackathon",
          event_date: event.event_date ?? "",
          start_time: event.start_time ? event.start_time.slice(0, 5) : "",
          end_time: event.end_time ? event.end_time.slice(0, 5) : "",
          venue: event.venue ?? "",
          registration_deadline: toLocalInput(event.registration_deadline),
          participant_limit: event.participant_limit ? String(event.participant_limit) : "",
          rules: event.rules ?? "",
          image_url: event.image_url ?? "",
        },
        participationType: event.participation_type === "team" ? "team" : "individual",
        minTeamSize: String(event.min_team_size ?? 2),
        maxTeamSize: String(event.max_team_size ?? 4),
      });
    } catch (err) {
      setError(friendlyError(err, "Unable to load this event"));
    }
  }, [eventId, router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch-on-mount
    load();
  }, [load]);

  if (initial) {
    return <EventForm mode="edit" eventId={eventId} initial={initial} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <FacultyNavigation />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {notFound ? (
          <EmptyState
            icon={CalendarX2}
            title="Event not found"
            description="It may have been deleted, or you may not have access to it."
            action={
              <Button variant="outline" asChild>
                <Link href="/faculty/events">Back to your events</Link>
              </Button>
            }
          />
        ) : error ? (
          <EmptyState
            icon={CalendarX2}
            tone="destructive"
            title="Couldn't load this event"
            description={error}
            action={
              <Button variant="outline" onClick={() => load()}>
                Try again
              </Button>
            }
          />
        ) : (
          <div aria-busy="true" aria-label="Loading event">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="mt-3 h-8 w-64" />
            <Skeleton className="mt-3 h-4 w-96 max-w-full" />
            <div className="mt-10 rounded-xl border border-border bg-card p-6">
              <SkeletonText lines={6} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

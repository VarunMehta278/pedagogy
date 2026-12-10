"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ArrowRight,
  Clock3,
  MapPin,
  Search,
  Users,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { SkeletonGrid } from "@/components/ui/skeleton";
import { Stagger, StaggerItem, FadeIn } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import { friendlyError } from "@/lib/errors";
import { RemoteImage } from "@/components/ui/remote-image";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5001/api";

type EventData = {
  id: string;
  title: string;
  description?: string | null;
  category: string;
  event_date: string;
  start_time?: string | null;
  end_time?: string | null;
  venue: string;
  registration_deadline?: string | null;
  participant_limit?: number | null;
  rules?: string | null;
  image_url?: string | null;
  status: string;
};

const categories = [
  "All",
  "Hackathon",
  "Workshop",
  "Competition",
  "Seminar",
  "Conference",
  "Technical",
];

export default function EventsPage() {
  const [events, setEvents] =
    useState<EventData[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/events`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to load events"
        );
      }

      setEvents(data.events || []);
    } catch (err) {
      console.error(
        "Load events error:",
        err
      );

      setError(
        friendlyError(err, "Failed to load events")
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchText =
        `${event.title} ${event.description || ""} ${event.category} ${event.venue}`
          .toLowerCase();

      const matchesSearch =
        searchText.includes(
          search.toLowerCase()
        );

      const matchesCategory =
        category === "All" ||
        event.category.toLowerCase() ===
          category.toLowerCase();

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [events, search, category]);

  const formatDate = (
    date?: string | null
  ) => {
    if (!date) return "—";

    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (
    time?: string | null
  ) => {
    if (!time) return "";

    const [hours, minutes] =
      time.split(":");

    const date = new Date();

    date.setHours(
      Number(hours),
      Number(minutes)
    );

    return date.toLocaleTimeString(
      "en-IN",
      {
        hour: "numeric",
        minute: "2-digit",
      }
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  const hasFilters = Boolean(search) || category !== "All";

  return (
    <main className="min-h-screen bg-background">

      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">

        {/* Intro + search */}

        <FadeIn>
          <section className="relative">
            <p className="text-sm font-semibold text-primary">Events</p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              What&rsquo;s happening on campus
            </h1>

            <p className="mt-3 max-w-xl text-muted-foreground">
              Hackathons, workshops, competitions and talks open for
              registration.
            </p>

            <div className="relative mt-8 max-w-xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />

              <Input
                type="search"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by name, category or venue"
                aria-label="Search events"
                className="h-11 pl-10 text-sm"
              />
            </div>
          </section>
        </FadeIn>

        {/* Categories */}

        <section className="mt-8">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  category === item
                    ? "bg-foreground text-background"
                    : "border border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Heading */}

        <section className="mt-10 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {category === "All" ? "All upcoming events" : category}
            </h2>
          </div>

          {!loading && !error && (
            <p className="text-xs tabular text-muted-foreground">
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "event" : "events"}
            </p>
          )}
        </section>

        {/* Loading */}

        {loading && (
          <SkeletonGrid count={6} className="mt-6" />
        )}

        {/* Error */}

        {!loading && error && (
          <Alert
            tone="destructive"
            title="Couldn't load events"
            className="mt-6"
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={loadEvents}
              >
                Try again
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* Empty */}

        {!loading &&
          !error &&
          filteredEvents.length === 0 && (
            <EmptyState
              icon={Search}
              title="No events found"
              description={
                hasFilters
                  ? "Try a different search term or choose another category."
                  : "There are no events published yet. Check back soon."
              }
              className="mt-6"
              action={
                hasFilters ? (
                  <Button onClick={clearFilters}>
                    Clear filters
                  </Button>
                ) : undefined
              }
            />
          )}

        {/* Event Grid */}

        {!loading &&
          !error &&
          filteredEvents.length > 0 && (
            <Stagger className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <StaggerItem key={event.id}>
                  <EventCard
                    event={event}
                    formatDate={formatDate}
                    formatTime={formatTime}
                  />
                </StaggerItem>
              ))}
            </Stagger>
          )}

      </div>

    </main>
  );
}


/* -------------------------------- */
/* Event Card */
/* -------------------------------- */

function EventCard({
  event,
  formatDate,
  formatTime,
}: {
  event: EventData;
  formatDate: (
    date?: string | null
  ) => string;
  formatTime: (
    time?: string | null
  ) => string;
}) {
  return (
    <article className="group h-full overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-md">

      {/* Image */}

      <div className="relative h-52 overflow-hidden bg-muted">

        <RemoteImage
          src={event.image_url}
          alt={`Cover image for ${event.title}`}
          sizes="(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw"
          className="transition duration-500 group-hover:scale-105"
          fallback={
            <div className="bg-aurora grid-pattern flex h-full items-center justify-center bg-muted">
              <CalendarDays className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
            </div>
          }
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-card px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-sm">
          {event.category}
        </span>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs font-medium text-white/70">
            {formatDate(event.event_date)}
          </p>

          <h3 className="mt-1 line-clamp-2 text-xl font-semibold text-white">
            {event.title}
          </h3>
        </div>

      </div>

      {/* Content */}

      <div className="p-5">

        {event.description && (
          <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
            {event.description}
          </p>
        )}

        <div className="mt-5 space-y-3">

          <EventMeta
            icon={<MapPin size={14} aria-hidden="true" />}
            text={event.venue}
          />

          {event.start_time && (
            <EventMeta
              icon={<Clock3 size={14} aria-hidden="true" />}
              text={`${formatTime(event.start_time)}${
                event.end_time
                  ? ` – ${formatTime(event.end_time)}`
                  : ""
              }`}
            />
          )}

          <EventMeta
            icon={<Users size={14} aria-hidden="true" />}
            text={
              event.participant_limit
                ? `${event.participant_limit} participant limit`
                : "Open registration"
            }
          />

        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-5">

          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Registration Deadline
            </p>

            <p className="mt-1 text-xs font-semibold text-foreground">
              {event.registration_deadline
                ? new Date(
                    event.registration_deadline
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })
                : "No deadline"}
            </p>
          </div>

          <Link
            href={`/events/${event.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-px hover:shadow-brand"
          >
            View Event
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

        </div>

      </div>

    </article>
  );
}


/* -------------------------------- */
/* Event Meta */
/* -------------------------------- */

function EventMeta({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-foreground">
        {icon}
      </span>

      <span className="truncate">{text}</span>
    </div>
  );
}

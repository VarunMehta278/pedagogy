"use client";

import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

type Kind = "volunteer" | "judge";

/*
 * Whether the signed-in person is assigned to volunteer at, or judge,
 * at least one event. Students and faculty only see the "Volunteering"
 * / "Judging" nav link once they actually have an assignment.
 *
 * One request per kind per page load, shared by every caller.
 */
const cache = new Map<Kind, Promise<number>>();

function countAssignments(kind: Kind): Promise<number> {
  const cached = cache.get(kind);
  if (cached) return cached;

  const request = fetch(`${API_URL}/${kind}/events`, { credentials: "include" })
    .then(async (response) => {
      if (!response.ok) return 0;
      const data = await response.json().catch(() => ({}));
      return Array.isArray(data.events) ? data.events.length : 0;
    })
    .catch(() => 0);

  cache.set(kind, request);
  // Allow a fresh check on the next navigation-heavy session.
  window.setTimeout(() => cache.delete(kind), 60_000);
  return request;
}

export function useHasAssignments(kind: Kind, enabled = true) {
  const [has, setHas] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    countAssignments(kind).then((count) => {
      if (active) setHas(count > 0);
    });
    return () => {
      active = false;
    };
  }, [kind, enabled]);

  return has;
}

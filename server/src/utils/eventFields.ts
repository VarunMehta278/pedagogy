import {
  type Checked,
  checkDate,
  checkDateTime,
  checkHttpUrl,
  checkIntInRange,
  checkText,
  checkTime,
} from "./validate";

/*
 * The editable fields of an event, validated once for both create
 * and update so the two can never drift apart.
 */
export type EventFields = {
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
};

export type EventFieldsResult =
  | { ok: true; fields: EventFields }
  | { ok: false; message: string };

export function parseEventFields(body: unknown): EventFieldsResult {
  const input = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

  const checks = {
    title: checkText(input.title, "Title", { required: true, max: 150 }),
    category: checkText(input.category, "Category", { required: true, max: 60 }),
    venue: checkText(input.venue, "Venue", { required: true, max: 150 }),
    description: checkText(input.description, "Description", { max: 5000 }),
    rules: checkText(input.rules, "Rules", { max: 5000 }),
    event_date: checkDate(input.event_date, "Event date", { required: true }),
    start_time: checkTime(input.start_time, "Start time"),
    end_time: checkTime(input.end_time, "End time"),
    registration_deadline: checkDateTime(input.registration_deadline, "Registration deadline"),
    participant_limit: checkIntInRange(input.participant_limit, "Participant limit", {
      min: 1,
      max: 100000,
    }),
    image_url: checkHttpUrl(input.image_url, "Image URL"),
  };

  for (const check of Object.values(checks)) {
    if (!check.ok) return { ok: false, message: check.message };
  }

  const value = <T>(c: Checked<T | null | undefined>): T | null =>
    c.ok ? c.value ?? null : null;

  const fields: EventFields = {
    title: value<string>(checks.title) as string,
    category: value<string>(checks.category) as string,
    venue: value<string>(checks.venue) as string,
    description: value<string>(checks.description),
    rules: value<string>(checks.rules),
    event_date: value<string>(checks.event_date) as string,
    start_time: value<string>(checks.start_time),
    end_time: value<string>(checks.end_time),
    registration_deadline: value<string>(checks.registration_deadline),
    participant_limit: value<number>(checks.participant_limit),
    image_url: value<string>(checks.image_url),
  };

  if (
    fields.start_time &&
    fields.end_time &&
    fields.start_time.slice(0, 5) >= fields.end_time.slice(0, 5)
  ) {
    return { ok: false, message: "End time must be later than start time" };
  }

  if (
    fields.registration_deadline &&
    new Date(fields.registration_deadline) >
      new Date(`${fields.event_date}T23:59:59`)
  ) {
    return {
      ok: false,
      message: "Registration deadline cannot be after the event date",
    };
  }

  return { ok: true, fields };
}

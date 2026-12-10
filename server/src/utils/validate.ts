/*
 * Small, dependency-free input validators.
 *
 * Controllers used to call `.trim()` directly on body fields, so a
 * number or an object in the JSON turned into a 500 instead of a
 * 400, and nothing capped the length of free-text fields. These
 * helpers return either a clean value or a user-facing problem.
 *
 * Pure functions, so they are unit-tested without a database.
 */

export type Checked<T> = { ok: true; value: T } | { ok: false; message: string };

const ok = <T>(value: T): Checked<T> => ({ ok: true, value });
const fail = <T>(message: string): Checked<T> => ({ ok: false, message });

/*
 * A trimmed string. `undefined` passes through (field not sent),
 * `null` / "" become null unless the field is required.
 */
export function checkText(
  value: unknown,
  label: string,
  { required = false, max = 200 }: { required?: boolean; max?: number } = {}
): Checked<string | null | undefined> {
  if (value === undefined) {
    return required ? fail(`${label} is required`) : ok(undefined);
  }

  if (value === null || value === "") {
    return required ? fail(`${label} is required`) : ok(null);
  }

  if (typeof value !== "string") {
    return fail(`${label} must be text`);
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return required ? fail(`${label} is required`) : ok(null);
  }

  if (trimmed.length > max) {
    return fail(`${label} must be ${max} characters or fewer`);
  }

  return ok(trimmed);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function checkEmail(value: unknown): Checked<string> {
  if (typeof value !== "string" || !value.trim()) {
    return fail("Email is required");
  }

  const email = value.trim().toLowerCase();

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return fail("Enter a valid email address");
  }

  return ok(email);
}

/*
 * Only absolute https URLs. Rejects http: (an insecure image on an
 * HTTPS page is mixed content), javascript:, data:, file: and relative
 * paths, so a stored value can safely be used as an <img src> anywhere.
 */
export function checkHttpUrl(
  value: unknown,
  label: string,
  { max = 2048 }: { max?: number } = {}
): Checked<string | null | undefined> {
  if (value === undefined) return ok(undefined);
  if (value === null || value === "") return ok(null);

  if (typeof value !== "string") {
    return fail(`${label} must be a link`);
  }

  const trimmed = value.trim();

  if (!trimmed) return ok(null);

  if (trimmed.length > max) {
    return fail(`${label} is too long`);
  }

  let parsed: URL;

  try {
    parsed = new URL(trimmed);
  } catch {
    return fail(`${label} must be a full link starting with https://`);
  }

  if (parsed.protocol !== "https:") {
    return fail(`${label} must be a secure link starting with https://`);
  }

  return ok(parsed.toString());
}

/* YYYY-MM-DD that is a real calendar date. */
export function checkDate(
  value: unknown,
  label: string,
  { required = false }: { required?: boolean } = {}
): Checked<string | null | undefined> {
  if (value === undefined) {
    return required ? fail(`${label} is required`) : ok(undefined);
  }

  if (value === null || value === "") {
    return required ? fail(`${label} is required`) : ok(null);
  }

  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return fail(`${label} must be a valid date`);
  }

  const parsed = new Date(`${value}T00:00:00Z`);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== value
  ) {
    return fail(`${label} must be a valid date`);
  }

  return ok(value);
}

/* Any value Date can parse (used for timestamps like deadlines). */
export function checkDateTime(
  value: unknown,
  label: string
): Checked<string | null | undefined> {
  if (value === undefined) return ok(undefined);
  if (value === null || value === "") return ok(null);

  if (typeof value !== "string" || Number.isNaN(new Date(value).getTime())) {
    return fail(`${label} must be a valid date and time`);
  }

  return ok(value);
}

/* HH:MM or HH:MM:SS, 24-hour. */
export function checkTime(
  value: unknown,
  label: string
): Checked<string | null | undefined> {
  if (value === undefined) return ok(undefined);
  if (value === null || value === "") return ok(null);

  if (
    typeof value !== "string" ||
    !/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value)
  ) {
    return fail(`${label} must be a valid time`);
  }

  return ok(value);
}

export function checkIntInRange(
  value: unknown,
  label: string,
  { min, max }: { min: number; max: number }
): Checked<number | null | undefined> {
  if (value === undefined) return ok(undefined);
  if (value === null || value === "") return ok(null);

  const numeric = Number(value);

  if (!Number.isInteger(numeric) || numeric < min || numeric > max) {
    return fail(`${label} must be a whole number between ${min} and ${max}`);
  }

  return ok(numeric);
}

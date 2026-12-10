/*
 * Lightweight bot protection for public forms (sign-up).
 *
 * The sign-up form sends two extra fields:
 *   pdg_hp_field — a honeypot input people never see. Bots that fill
 *                  every field put something in it.
 *   form_ms      — how long the form was open before submitting.
 *                  Scripts submit instantly; people take seconds.
 *
 * Both must be present, so a script posting straight to the API has
 * to imitate the form, and the IP rate limit still applies on top.
 * This is a speed bump, not a CAPTCHA — see the report for adding
 * Cloudflare Turnstile if real abuse appears.
 */
export const MIN_FORM_MS = 2000;
export const MAX_FORM_MS = 24 * 60 * 60 * 1000;

export type BotVerdict = { ok: true } | { ok: false; reason: string };

export function checkHumanSubmission(body: unknown): BotVerdict {
  const input = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

  if (!("pdg_hp_field" in input) || !("form_ms" in input)) {
    return { ok: false, reason: "missing-fields" };
  }

  if (typeof input.pdg_hp_field !== "string" || input.pdg_hp_field.length > 0) {
    return { ok: false, reason: "honeypot" };
  }

  const elapsed = Number(input.form_ms);

  if (!Number.isFinite(elapsed) || elapsed < MIN_FORM_MS || elapsed > MAX_FORM_MS) {
    return { ok: false, reason: "timing" };
  }

  return { ok: true };
}

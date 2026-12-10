/*
 * Client-side checks that mirror the API's own rules
 * (server/src/utils/validate.ts), so people see the problem next to
 * the field instead of after a round trip. The API still re-checks
 * everything.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function emailProblem(value: string): string {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, like name@example.com.";
  }
  return "";
}

export function nameProblem(value: string): string {
  const name = value.trim();
  if (!name) return "Enter your full name.";
  if (name.length < 2) return "Name is too short.";
  if (name.length > 100) return "Name must be 100 characters or fewer.";
  return "";
}

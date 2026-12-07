import { randomInt } from "crypto";

import { getPasswordProblem } from "./password";

/*
 * A temporary password an admin can read out or paste to a new staff
 * member. 12 characters from an alphabet without look-alikes (no 0/O,
 * 1/l/I), always satisfying the sign-up password policy.
 */
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LOWER = "abcdefghijkmnopqrstuvwxyz";
const DIGITS = "23456789";
const ALL = UPPER + LOWER + DIGITS;

const pick = (alphabet: string) => alphabet[randomInt(alphabet.length)];

export function generateTemporaryPassword(length = 12): string {
  for (;;) {
    const chars = [pick(UPPER), pick(LOWER), pick(DIGITS)];

    while (chars.length < length) chars.push(pick(ALL));

    // Fisher–Yates so the guaranteed characters aren't always first.
    for (let i = chars.length - 1; i > 0; i -= 1) {
      const j = randomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    const password = chars.join("");

    if (!getPasswordProblem(password)) return password;
  }
}

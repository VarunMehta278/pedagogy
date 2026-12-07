import test from "node:test";
import assert from "node:assert/strict";

import { generateTemporaryPassword } from "../src/utils/tempPassword";
import { getPasswordProblem } from "../src/utils/password";

test("temporary passwords always satisfy the sign-up policy", () => {
  for (let i = 0; i < 500; i += 1) {
    const password = generateTemporaryPassword();
    assert.equal(password.length, 12);
    assert.equal(getPasswordProblem(password), null);
    assert.doesNotMatch(password, /[0O1lI]/);
  }
});

test("temporary passwords are not repeated", () => {
  const seen = new Set(Array.from({ length: 200 }, () => generateTemporaryPassword()));
  assert.equal(seen.size, 200);
});

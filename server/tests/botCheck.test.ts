import test from "node:test";
import assert from "node:assert/strict";

import { checkHumanSubmission } from "../src/utils/botCheck";

test("a normal form submission passes", () => {
  assert.deepEqual(checkHumanSubmission({ pdg_hp_field: "", form_ms: 9000 }), { ok: true });
});

test("a filled honeypot is rejected", () => {
  assert.equal(checkHumanSubmission({ pdg_hp_field: "http://spam", form_ms: 9000 }).ok, false);
});

test("an instant submission is rejected", () => {
  assert.equal(checkHumanSubmission({ pdg_hp_field: "", form_ms: 300 }).ok, false);
});

test("a direct API post without the form fields is rejected", () => {
  assert.equal(checkHumanSubmission({ name: "x", email: "a@b.co" }).ok, false);
  assert.equal(checkHumanSubmission(null).ok, false);
});

test("nonsense timings are rejected", () => {
  assert.equal(checkHumanSubmission({ pdg_hp_field: "", form_ms: "abc" }).ok, false);
  assert.equal(checkHumanSubmission({ pdg_hp_field: "", form_ms: 1e12 }).ok, false);
});

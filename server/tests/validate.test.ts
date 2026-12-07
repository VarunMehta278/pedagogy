import test from "node:test";
import assert from "node:assert/strict";

import {
  checkDate,
  checkDateTime,
  checkEmail,
  checkHttpUrl,
  checkIntInRange,
  checkText,
  checkTime,
} from "../src/utils/validate";

test("checkText trims, caps length and rejects non-strings", () => {
  assert.deepEqual(checkText("  Hack Night  ", "Title"), { ok: true, value: "Hack Night" });
  assert.deepEqual(checkText(undefined, "Title"), { ok: true, value: undefined });
  assert.deepEqual(checkText("", "Venue"), { ok: true, value: null });
  assert.equal(checkText("", "Title", { required: true }).ok, false);
  assert.equal(checkText(42, "Title").ok, false);
  assert.equal(checkText({ a: 1 }, "Title").ok, false);
  assert.equal(checkText("x".repeat(201), "Title").ok, false);
  assert.equal(checkText("x".repeat(200), "Title").ok, true);
});

test("checkEmail normalises and validates", () => {
  assert.deepEqual(checkEmail("  Varun@Example.COM "), { ok: true, value: "varun@example.com" });
  assert.equal(checkEmail("not-an-email").ok, false);
  assert.equal(checkEmail("a@b").ok, false);
  assert.equal(checkEmail(123).ok, false);
  assert.equal(checkEmail("").ok, false);
});

test("checkHttpUrl only accepts absolute http(s) links", () => {
  assert.equal(checkHttpUrl("https://example.com/a.png", "Image").ok, true);
  assert.equal(checkHttpUrl("http://example.com/a.png", "Image").ok, true);
  assert.equal(checkHttpUrl("javascript:alert(1)", "Image").ok, false);
  assert.equal(checkHttpUrl("data:image/png;base64,AAAA", "Image").ok, false);
  assert.equal(checkHttpUrl("/relative.png", "Image").ok, false);
  assert.equal(checkHttpUrl("file:///etc/passwd", "Image").ok, false);
  assert.deepEqual(checkHttpUrl("", "Image"), { ok: true, value: null });
  assert.deepEqual(checkHttpUrl(undefined, "Image"), { ok: true, value: undefined });
  assert.equal(checkHttpUrl("https://e.com/" + "a".repeat(3000), "Image").ok, false);
});

test("checkDate requires a real calendar date", () => {
  assert.equal(checkDate("2026-12-20", "Event date").ok, true);
  assert.equal(checkDate("2026-02-30", "Event date").ok, false);
  assert.equal(checkDate("20-12-2026", "Event date").ok, false);
  assert.equal(checkDate("", "Event date", { required: true }).ok, false);
});

test("checkDateTime and checkTime", () => {
  assert.equal(checkDateTime("2026-12-19T18:00", "Deadline").ok, true);
  assert.equal(checkDateTime("tomorrow-ish", "Deadline").ok, false);
  assert.equal(checkTime("09:30", "Start time").ok, true);
  assert.equal(checkTime("09:30:00", "Start time").ok, true);
  assert.equal(checkTime("25:00", "Start time").ok, false);
});

test("checkIntInRange", () => {
  assert.deepEqual(checkIntInRange("3", "Year", { min: 1, max: 4 }), { ok: true, value: 3 });
  assert.equal(checkIntInRange(5, "Year", { min: 1, max: 4 }).ok, false);
  assert.equal(checkIntInRange(2.5, "Year", { min: 1, max: 4 }).ok, false);
  assert.deepEqual(checkIntInRange(null, "Year", { min: 1, max: 4 }), { ok: true, value: null });
});

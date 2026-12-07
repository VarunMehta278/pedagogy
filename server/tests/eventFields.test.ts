import test from "node:test";
import assert from "node:assert/strict";

import { parseEventFields } from "../src/utils/eventFields";

const valid = {
  title: "  AI Hackathon ",
  category: "Hackathon",
  venue: "Innovation Lab",
  event_date: "2026-12-20",
  start_time: "09:30",
  end_time: "17:00",
  registration_deadline: "2026-12-18T18:00",
  participant_limit: "120",
  image_url: "https://example.com/banner.jpg",
};

test("accepts a complete event and normalises it", () => {
  const result = parseEventFields(valid);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.fields.title, "AI Hackathon");
  assert.equal(result.fields.participant_limit, 120);
  assert.equal(result.fields.description, null);
});

test("requires title, category, venue and date", () => {
  for (const key of ["title", "category", "venue", "event_date"]) {
    const result = parseEventFields({ ...valid, [key]: "" });
    assert.equal(result.ok, false, key);
  }
});

test("rejects non-string titles instead of crashing", () => {
  assert.equal(parseEventFields({ ...valid, title: 42 }).ok, false);
});

test("rejects end before start and deadline after event", () => {
  assert.equal(parseEventFields({ ...valid, end_time: "09:00" }).ok, false);
  assert.equal(
    parseEventFields({ ...valid, registration_deadline: "2026-12-21T09:00" }).ok,
    false
  );
});

test("rejects unsafe image links and bad limits", () => {
  assert.equal(parseEventFields({ ...valid, image_url: "javascript:alert(1)" }).ok, false);
  assert.equal(parseEventFields({ ...valid, participant_limit: 0 }).ok, false);
  assert.equal(parseEventFields({ ...valid, participant_limit: "ten" }).ok, false);
});

test("rejects impossible dates", () => {
  assert.equal(parseEventFields({ ...valid, event_date: "2026-02-31" }).ok, false);
});

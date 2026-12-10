import test from "node:test";
import assert from "node:assert/strict";

import { requireHttps } from "../src/middleware/securityMiddleware";

function run(method: string, proto: string | undefined, env = "production") {
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = env;

  let status = 0;
  let location = "";
  let passed = false;
  const headers: Record<string, string | undefined> = {
    "x-forwarded-proto": proto,
    host: "api.example.com",
  };
  const req: any = {
    method,
    originalUrl: "/api/events?x=1",
    get: (name: string) => headers[name.toLowerCase()],
  };
  const res: any = {
    redirect(code: number, url: string) {
      status = code;
      location = url;
      return res;
    },
    status(code: number) {
      status = code;
      return res;
    },
    json() {
      return res;
    },
  };

  requireHttps(req, res, () => {
    passed = true;
  });

  process.env.NODE_ENV = previous;
  return { status, location, passed };
}

test("plain-HTTP GET is redirected to HTTPS in production", () => {
  const result = run("GET", "http");
  assert.equal(result.status, 308);
  assert.equal(result.location, "https://api.example.com/api/events?x=1");
});

test("plain-HTTP POST is refused, not redirected", () => {
  const result = run("POST", "http");
  assert.equal(result.status, 403);
  assert.equal(result.passed, false);
});

test("HTTPS and internal requests pass through", () => {
  assert.equal(run("POST", "https").passed, true);
  assert.equal(run("GET", "https, http").passed, true);
  assert.equal(run("GET", undefined).passed, true);
});

test("nothing is enforced outside production", () => {
  assert.equal(run("GET", "http", "development").passed, true);
});

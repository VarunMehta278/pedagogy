import { Router } from "express";

import {
  register,
  login,
  logout,
} from "../controllers/authController";

import { rateLimit } from "../middleware/rateLimitMiddleware";

const router = Router();

/*
 * Credential endpoints are throttled per IP. Without
 * this, a password can be guessed as fast as the server
 * will answer.
 */
/*
 * A whole classroom on college Wi-Fi shares ONE public IP, so limits
 * keyed on IP alone locked out the class after a handful of logins.
 *
 * - Per account: 10 attempts / 15 min for one email from one network
 *   (the brute-force guard).
 * - Per network: a generous ceiling so a scripted attack across many
 *   emails is still capped.
 */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message:
    "Too many login attempts. Please try again in a few minutes.",
  keyBy: (req) =>
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase().slice(0, 254)
      : "",
});

const loginNetworkLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message:
    "Too many login attempts from this network. Please try again in a few minutes.",
  keyBy: () => "network",
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 300,
  message:
    "Too many accounts created from this network. Please try again later.",
});

router.post(
  "/register",
  registerLimiter,
  register
);

router.post("/login", loginNetworkLimiter, loginLimiter, login);

router.post("/logout", logout);

export default router;

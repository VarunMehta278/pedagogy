import { NextFunction, Request, Response } from "express";

/*
 * Baseline security headers.
 *
 * helmet would do this, but it is a dependency for six headers. This
 * API only ever answers JSON or a PDF, so the policy can be strict:
 * nothing it returns should be framed, sniffed or allowed to run
 * script.
 */
export const securityHeaders = (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'none'; frame-ancestors 'none'"
  );

  if (process.env.NODE_ENV === "production") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  next();
};

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/*
 * CSRF protection by Origin check.
 *
 * In production the session cookie is SameSite=None (the frontend
 * and API are on different sites), so the browser attaches it to
 * cross-site requests too. CORS stops another site from READING the
 * answer, but not from SENDING a state-changing request — a plain
 * form post needs no preflight.
 *
 * Every browser sends an Origin header on cross-origin POST/PUT/
 * PATCH/DELETE, so any unsafe request whose Origin is not one of
 * ours is refused before it reaches a handler. Requests with no
 * Origin at all (curl, server-to-server, the smoke test) are not
 * browser CSRF and are let through; they still need a valid cookie.
 */
export const requireTrustedOrigin = (
  isAllowedOrigin: (origin: string) => boolean
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (SAFE_METHODS.has(req.method)) {
      return next();
    }

    const origin = req.get("origin");

    if (!origin || isAllowedOrigin(origin)) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Request blocked: untrusted origin",
    });
  };
};

/*
 * HTTPS only, in production.
 *
 * Render (and Vercel in front of it) terminate TLS and forward the
 * original scheme in X-Forwarded-Proto. A plain-HTTP GET is redirected to the same
 * URL over HTTPS; anything else is refused outright, because
 * redirecting a POST would mean its body (passwords included) already
 * crossed the network unencrypted.
 */
export const requireHttps = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (process.env.NODE_ENV !== "production") {
    return next();
  }

  /*
   * Only act when the proxy positively reports the visitor used plain
   * HTTP. Internal traffic with no X-Forwarded-Proto at all (Render's
   * own health checks) is left alone.
   */
  const forwardedProto = (req.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();

  if (forwardedProto !== "http") {
    return next();
  }

  if (req.method === "GET" || req.method === "HEAD") {
    return res.redirect(308, `https://${req.get("host")}${req.originalUrl}`);
  }

  return res.status(403).json({
    success: false,
    message: "HTTPS is required",
  });
};

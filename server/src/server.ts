import express, {
  NextFunction,
  Request,
  Response,
} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { supabase } from "./config/supabase";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import eventRoutes from "./routes/eventRoutes";
import registrationRoutes from "./routes/registrationRoutes";
import certificateRoutes from "./routes/certificateRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import adminRoutes from "./routes/adminRoutes";
import adminEventRoutes from "./routes/adminEventRoutes";
import analyticsRoutes from "./routes/analyticsRoutes";
import judgeRoutes from "./routes/judgeRoutes";
import volunteerRoutes from "./routes/volunteerRoutes";
import teamRoutes from "./routes/teamRoutes";
import {
  requireHttps,
  requireTrustedOrigin,
  securityHeaders,
} from "./middleware/securityMiddleware";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/*
 * Render terminates TLS and forwards over plain HTTP, so without this
 * every request looks like it came from the proxy: req.ip would be the
 * proxy's address and the IP-keyed rate limiter would put all users in
 * one bucket, letting a single attacker lock out everybody.
 */
app.set("trust proxy", 1);

// Do not advertise the framework in every response.
app.disable("x-powered-by");
app.use(requireHttps);
app.use(securityHeaders);

// Middleware

/*
 * A browser's Origin header never carries a trailing slash or mixed
 * case, and the comparison below is an exact string match, so the
 * configured value is normalised to the same shape first. A
 * FRONTEND_URL of "https://example.vercel.app/" would otherwise fail
 * to match and the API would answer without CORS headers, which the
 * browser reports as "Failed to fetch".
 *
 * FRONTEND_URL may list several origins separated by commas, so a
 * Vercel preview deployment can be allowed alongside the production
 * domain without changing this file.
 */
const normaliseOrigin = (value: string) =>
  value.trim().replace(/\/+$/, "").toLowerCase();

const allowedOrigins = new Set(
  [
    "http://localhost:3000",
    ...(process.env.FRONTEND_URL || "").split(","),
  ]
    .map(normaliseOrigin)
    .filter(Boolean)
);

if (
  process.env.NODE_ENV === "production" &&
  !process.env.FRONTEND_URL
) {
  console.warn(
    "FRONTEND_URL is not set. Cross-site requests from the deployed " +
      "frontend will be blocked by CORS."
  );
}

/*
 * In development, accept the frontend on any local port and on
 * 127.0.0.1 as well as localhost. Opening the app as
 * http://127.0.0.1:3000, or on a second dev port, otherwise fails
 * with "Failed to fetch" on every request.
 */
const LOCAL_DEV_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

const isAllowedOrigin = (origin: string) =>
  allowedOrigins.has(normaliseOrigin(origin)) ||
  (process.env.NODE_ENV !== "production" &&
    LOCAL_DEV_ORIGIN.test(origin));

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests without an Origin header (server-to-server,
      // curl) are allowed; they still need a valid cookie.
      if (!origin) {
        return callback(null, true);
      }

      /*
       * Signalling "not allowed" (rather than passing an Error)
       * simply omits the CORS headers, which is what actually
       * blocks the browser, without a 500.
       */
      return callback(null, isAllowedOrigin(origin));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));

// CSRF: refuse state-changing requests from other sites.
app.use(requireTrustedOrigin(isAllowedOrigin));

app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use(
  "/api/certificates",
  certificateRoutes
);
app.use(
  "/api/notifications",
  notificationRoutes
);
app.use("/api/admin", adminRoutes);
app.use(
  "/api/admin/events",
  adminEventRoutes
);
app.use(
  "/api/admin/analytics",
  analyticsRoutes
);
app.use("/api/judge", judgeRoutes);
app.use("/api/volunteer", volunteerRoutes);

/*
 * Team routes are mounted at /api rather than under a prefix because
 * they span two shapes: /api/teams/... and /api/events/:id/teams/...
 * Mounted AFTER eventRoutes so the existing /api/events routes keep
 * first claim on their paths.
 */
app.use("/api", teamRoutes);


// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Pedagogy API is running 🚀",
  });
});
/*
 * Database connectivity probe — development only. In production it
 * was a public, unauthenticated endpoint that returned a real user id.
 */
if (process.env.NODE_ENV !== "production") app.get("/api/test-db", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id")
      .limit(1);

    if (error) {
      console.error("Supabase error:", error);

      return res.status(500).json({
        success: false,
        message: "Database connection failed",
      });
    }

    res.json({
      success: true,
      message: "Supabase database connected successfully 🚀",
      data,
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});
/*
 * Unknown API routes answer in JSON, so a typo in a path
 * gives the client a parseable error instead of an HTML
 * page it cannot read.
 */
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

/*
 * Catch-all error handler.
 *
 * Without one, anything thrown or passed to next(err)
 * reached Express's default handler, which replies with
 * an HTML page containing the stack trace and absolute
 * file paths. The details are logged server-side and the
 * client gets a plain JSON message.
 */
app.use(
  (
    error: Error,
    req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    console.error(
      `Unhandled error on ${req.method} ${req.originalUrl}:`,
      error
    );

    if (res.headersSent) {
      return;
    }

    /*
     * Body-parser errors are the client's fault, not ours: a
     * malformed JSON body is a 400 and an oversized one a 413.
     */
    const parserError = error as Error & { type?: string };

    if (parserError.type === "entity.parse.failed") {
      return res.status(400).json({
        success: false,
        message: "Request body is not valid JSON",
      });
    }

    if (parserError.type === "entity.too.large") {
      return res.status(413).json({
        success: false,
        message: "Request body is too large",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Pedagogy API running on http://localhost:${PORT}`);
});
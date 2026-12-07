import { Router } from "express";

import {
  getMe,
  updateMe,
  changePassword,
  getAdminUsers,
  updateUserRole,
} from "../controllers/userController";

import { getAssignableUsers } from "../controllers/assignmentController";

import {
  authenticate,
  authorize,
} from "../middleware/authMiddleware";
import { rateLimit } from "../middleware/rateLimitMiddleware";

const router = Router();

const passwordChangeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many password change attempts. Please try again later.",
});

/*
 * Current user's profile
 */
router.get(
  "/me",
  authenticate,
  getMe
);

router.put(
  "/me",
  authenticate,
  updateMe
);

/*
 * Rate-limited like login: it checks a password, so it must not
 * become an unthrottled guessing oracle for a hijacked session.
 */
router.put(
  "/me/password",
  passwordChangeLimiter,
  authenticate,
  changePassword
);

/*
 * Admin user management
 *
 * IMPORTANT:
 * Keep this before any /:id route.
 */
router.get(
  "/admin",
  authenticate,
  authorize("admin"),
  getAdminUsers
);

/*
 * The pool faculty picks judges and volunteers from.
 *
 * Also before "/:id", and it only ever returns accounts that
 * already hold the requested role.
 */
router.get(
  "/assignable",
  authenticate,
  authorize("faculty", "admin"),
  getAssignableUsers
);

/*
 * Admin promotes or demotes a user. This is the only way an
 * account becomes a judge or a volunteer.
 */
router.put(
  "/:id/role",
  authenticate,
  authorize("admin"),
  updateUserRole
);

export default router;
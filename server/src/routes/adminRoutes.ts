import { Router } from "express";

import { createStaffUser, getAdminDashboard } from "../controllers/adminController";
import {
  authenticate,
  authorize,
} from "../middleware/authMiddleware";

const router = Router();

router.get(
  "/dashboard",
  authenticate,
  authorize("admin"),
  getAdminDashboard
);

// Create faculty / admin / judge accounts directly.
router.post(
  "/users",
  authenticate,
  authorize("admin"),
  createStaffUser
);

export default router;
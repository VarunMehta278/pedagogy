import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { supabase } from "../config/supabase";
import jwt from "jsonwebtoken";

import {
  SESSION_MAX_AGE_MS,
  sessionCookieOptions,
} from "../config/cookies";
import { getPasswordProblem } from "../utils/password";
import { checkEmail, checkIntInRange, checkText } from "../utils/validate";
import { isUniqueViolation } from "../utils/dbErrors";
import { checkHumanSubmission } from "../utils/botCheck";

/*
 * bcrypt only reads the first 72 bytes of a password, so anything
 * longer would silently be truncated. Cap well above any realistic
 * password and below that edge.
 */
const PASSWORD_MAX_LENGTH = 64;

/*
 * Compared against when no account matches, so a login for an
 * unknown email takes as long as one for a known email and the
 * response time does not reveal which addresses are registered.
 */
const DUMMY_HASH =
  "$2b$12$eozvYssFzow4ikIDv.qEsu1NyvG/RMoTWBvOuJzbCwEm6fjsYfdSu";

export const register = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      password,
      department,
      year,
    } = req.body;

    /*
     * Bot check first: an automated sign-up gets a vague answer and
     * nothing is looked up or written.
     */
    const botVerdict = checkHumanSubmission(req.body);
    if (!botVerdict.ok) {
      console.warn(`Blocked sign-up (${botVerdict.reason}) from ${req.ip}`);
      return res.status(400).json({
        success: false,
        message: "We couldn't create your account. Please wait a moment and try again.",
      });
    }

    const nameCheck = checkText(name, "Name", { required: true, max: 100 });
    if (!nameCheck.ok) {
      return res.status(400).json({ success: false, message: nameCheck.message });
    }

    const emailCheck = checkEmail(email);
    if (!emailCheck.ok) {
      return res.status(400).json({ success: false, message: emailCheck.message });
    }

    const departmentCheck = checkText(department, "Department", { max: 100 });
    if (!departmentCheck.ok) {
      return res.status(400).json({ success: false, message: departmentCheck.message });
    }

    const yearCheck = checkIntInRange(year, "Academic year", { min: 1, max: 4 });
    if (!yearCheck.ok) {
      return res.status(400).json({ success: false, message: yearCheck.message });
    }

    if (typeof password !== "string" || !password) {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    if (password.length > PASSWORD_MAX_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Password must be ${PASSWORD_MAX_LENGTH} characters or fewer`,
      });
    }

    const passwordProblem =
      getPasswordProblem(password);

    if (passwordProblem) {
      return res.status(400).json({
        success: false,
        message: passwordProblem,
      });
    }

    const normalizedEmail = emailCheck.value;

    // Check whether user already exists
    const { data: existingUser, error: existingUserError } =
      await supabase
        .from("users")
        .select("id")
        .eq("email", normalizedEmail)
        .maybeSingle();

    if (existingUserError) {
      console.error(existingUserError);

      return res.status(500).json({
        success: false,
        message: "Failed to check existing user",
      });
    }

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const { data: user, error: insertError } = await supabase
      .from("users")
      .insert({
        name: nameCheck.value as string,
        email: normalizedEmail,
        password: hashedPassword,
        // Public sign-up always creates students. Faculty/admin
        // accounts are provisioned separately, so the role is
        // intentionally never taken from the request body.
        role: "student",
        department: departmentCheck.value ?? null,
        year: yearCheck.value ?? null,
      })
      .select(
        "id, name, email, role, department, year, profile_image, created_at"
      )
      .single();

    /*
     * Two sign-ups for the same email at once both pass the lookup
     * above; the unique index rejects the second. That is a
     * "taken" answer, not a server failure.
     */
    if (insertError && isUniqueViolation(insertError)) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    if (insertError) {
      console.error(insertError);

      return res.status(500).json({
        success: false,
        message: "Failed to create account",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user,
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (password.length > 256) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (error) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: "Failed to find user",
      });
    }

    if (!user) {
      await bcrypt.compare(password, DUMMY_HASH);

      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare password with bcrypt hash
    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Create JWT
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      jwtSecret,
      {
        algorithm: "HS256",
        expiresIn: "7d",
      }
    );

    // Store JWT in secure HTTP-only cookie
    res.cookie("token", token, {
      ...sessionCookieOptions(),
      maxAge: SESSION_MAX_AGE_MS,
    });

    // Never send password back to frontend
    const { password: _, ...safeUser } = user;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: safeUser,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const logout = async (
  req: Request,
  res: Response
) => {
  try {
    res.clearCookie(
      "token",
      sessionCookieOptions()
    );

    return res.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to logout",
    });
  }
};
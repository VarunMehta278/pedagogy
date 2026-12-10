"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  X,
} from "lucide-react";

import { DEPARTMENTS } from "@/lib/departments";
import {
  dashboardPathForRole,
  fetchCurrentUser,
} from "@/lib/auth";
import {
  getPasswordRuleState,
  getPasswordStrength,
  isPasswordValid,
} from "@/lib/password";
import { Button } from "@/components/ui/button";
import {
  FieldError,
  Input,
  Label,
  Select,
} from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion/reveal";
import { AuthDecor, AuthPassCard } from "@/components/auth/auth-showcase";
import { friendlyError } from "@/lib/errors";
import { emailProblem, nameProblem } from "@/lib/validation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5001/api";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [passwordTouched, setPasswordTouched] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [attempted, setAttempted] = useState(false);

  /*
   * Bot protection (checked again by the API):
   * - a honeypot field that people never see or fill in;
   * - how long the form was open before submitting. Scripts submit
   *   instantly; a person needs several seconds.
   */
  const [honeypot, setHoneypot] = useState("");
  const [openedAt] = useState(() => Date.now());

  /*
   * Someone who is already signed in has no use for
   * this page, so send them to their dashboard.
   */
  useEffect(() => {
    let active = true;

    fetchCurrentUser().then((user) => {
      if (active && user) {
        router.replace(
          dashboardPathForRole(user.role)
        );
      }
    });

    return () => {
      active = false;
    };
  }, [router]);

  const ruleState =
    getPasswordRuleState(password);

  const strength =
    getPasswordStrength(password);

  const passwordOk = isPasswordValid(password);

  const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const nameError = attempted ? nameProblem(name) : "";
  const emailError = attempted ? emailProblem(email) : "";
  const confirmError =
    attempted && !passwordsMatch
      ? confirmPassword
        ? "Passwords do not match."
        : "Re-enter your password."
      : "";

  /*
   * The button stays enabled so pressing it can explain what is
   * missing; it is only disabled while a request is in flight.
   */
  const canSubmit =
    !loading;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    setAttempted(true);

    if (nameProblem(name) || emailProblem(email)) {
      return;
    }

    if (!isPasswordValid(password)) {
      setPasswordTouched(true);

      setError(
        "Your password does not meet all of the requirements yet."
      );

      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
            department: department || null,
            year: year ? Number(year) : null,
            // Bot checks — see the API's register handler.
            pdg_hp_field: honeypot,
            form_ms: Date.now() - openedAt,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed"
        );
      }

      /*
       * Hand off to login with a confirmation flag and
       * the email prefilled, so the new account holder
       * does not have to retype it.
       */
      router.replace(
        `/login?registered=1&email=${encodeURIComponent(
          email.trim()
        )}`
      );
    } catch (error) {
      setError(
        friendlyError(error, "Unable to create account")
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * Presentation only — the tone the strength meter and label
   * take on. Every required rule still has to pass regardless of
   * how strong the password scores.
   */
  const strengthTone =
    strength.score <= 2
      ? "destructive"
      : strength.score <= 4
      ? "warning"
      : strength.score === 5
      ? "info"
      : "success";

  const strengthBarClass = {
    destructive: "bg-destructive",
    warning: "bg-warning",
    info: "bg-info",
    success: "bg-success",
  }[strengthTone];

  const strengthLabelClass = {
    destructive: "text-destructive",
    warning: "text-warning",
    info: "text-info",
    success: "text-success",
  }[strengthTone];

  return (
    <main className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Form side */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-10">
          <FadeIn className="w-full max-w-lg">

            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-lg font-bold tracking-tight text-foreground">
                  Pedagogy
                </span>
              </Link>

              <h1 className="mt-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                Join Pedagogy and discover technical events.
              </p>
            </div>

            {error && (
              <Alert tone="destructive" className="mt-6">
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              {/*
                Honeypot. Positioned off-screen (not display:none, which
                some bots detect), skipped by keyboard and screen readers,
                and named so browsers never autofill it.
              */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
              >
                <label htmlFor="pdg_hp_field">Leave this field empty</label>
                <input
                  id="pdg_hp_field"
                  name="pdg_hp_field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="name">Full Name</Label>

                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(nameError) || undefined}
                  aria-describedby={nameError ? "name-error" : undefined}
                />
                {nameError && <FieldError id="name-error">{nameError}</FieldError>}
              </div>

              <div>
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={Boolean(emailError) || undefined}
                  aria-describedby={emailError ? "email-error" : undefined}
                />
                {emailError && <FieldError id="email-error">{emailError}</FieldError>}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="department">Department</Label>

                  <Select
                    id="department"
                    value={department}
                    onChange={(e) =>
                      setDepartment(e.target.value)
                    }
                  >
                    <option value="">
                      Select department
                    </option>

                    {DEPARTMENTS.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Label htmlFor="year">Year</Label>

                  <Select
                    id="year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  >
                    <option value="">Select year</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </Select>
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <Label htmlFor="password">Password</Label>

                <div className="relative">
                  <Input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordTouched(true);
                    }}
                    onBlur={() =>
                      setPasswordTouched(true)
                    }
                    placeholder="Create a strong password"
                    required
                    autoComplete="new-password"
                    aria-describedby="password-requirements"
                    className="pr-12"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* STRENGTH */}

                {password && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Password strength
                      </span>

                      <span
                        className={cn(
                          "text-xs font-semibold transition-colors duration-200",
                          strengthLabelClass
                        )}
                      >
                        {strength.label}
                      </span>
                    </div>

                    <div className="mt-1.5 flex h-1.5 gap-1">
                      {Array.from({ length: strength.max }).map(
                        (_, index) => (
                          <div
                            key={index}
                            className={cn(
                              "h-full flex-1 rounded-full bg-muted transition-colors duration-300",
                              index < strength.score &&
                                strengthBarClass
                            )}
                          />
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* REQUIREMENTS */}

                <ul
                  id="password-requirements"
                  className="mt-3.5 space-y-2"
                >
                  {ruleState.map((rule) => {
                    const showAsFailed =
                      passwordTouched && !rule.met;

                    return (
                      <li
                        key={rule.id}
                        className={cn(
                          "flex items-center gap-2.5 text-xs transition-colors duration-200",
                          rule.met
                            ? "text-foreground"
                            : showAsFailed
                            ? "text-destructive"
                            : "text-muted-foreground"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                            rule.met
                              ? "border-success/30 bg-success/15 text-success scale-100"
                              : showAsFailed
                              ? "border-destructive/30 bg-destructive/10 text-destructive"
                              : "border-border bg-muted text-muted-foreground"
                          )}
                        >
                          {rule.met ? (
                            <Check className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <X className="h-3 w-3" aria-hidden="true" />
                          )}
                        </span>

                        {rule.label}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <Label htmlFor="confirmPassword">
                  Confirm Password
                </Label>

                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="Re-enter your password"
                    required
                    autoComplete="new-password"
                    aria-invalid={
                      confirmPassword.length > 0 &&
                      !passwordsMatch
                    }
                    className="pr-12"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:text-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {confirmPassword && (
                  <p
                    className={cn(
                      "mt-2 flex items-center gap-1.5 text-xs font-medium transition-colors duration-200",
                      passwordsMatch
                        ? "text-success"
                        : "text-destructive"
                    )}
                  >
                    {passwordsMatch ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}

                    {passwordsMatch
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}

                {!confirmPassword && confirmError && (
                  <FieldError>{confirmError}</FieldError>
                )}
              </div>

              <Button
                type="submit"
                block
                size="lg"
                variant="brand"
                disabled={!canSubmit}
                loading={loading}
                loadingText="Creating account…"
              >
                Create Account
              </Button>

              <p className="text-center text-xs leading-5 text-muted-foreground">
                By creating an account, you agree to our{" "}
                <Link href="/terms" className="font-medium text-foreground underline-offset-4 hover:underline">
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="font-medium text-foreground underline-offset-4 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-primary hover:underline"
              >
                Login
              </Link>
            </p>

          </FadeIn>
        </div>

        {/* Branded side */}
        <div className="relative hidden overflow-hidden bg-brand-panel lg:flex lg:flex-col lg:justify-between lg:p-12">
          <AuthDecor />

          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-white/80">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Pedagogy
          </div>

          <div className="relative z-10 max-w-sm">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Join a campus that runs on real events.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Create your account to register for hackathons, workshops
              and competitions, and collect verified certificates for
              everything you complete.
            </p>
          </div>

          <AuthPassCard title="Code Sprint 2026" />

          <p className="relative z-10 text-xs text-white/60">
            Sign-up creates a student account. Faculty, judge and volunteer
            access is granted by your institution’s admin.
          </p>
        </div>

      </div>
    </main>
  );
}

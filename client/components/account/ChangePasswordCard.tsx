"use client";

import { FormEvent, useState } from "react";
import { Check, KeyRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { friendlyError } from "@/lib/errors";
import { isPasswordValid, passwordRules } from "@/lib/password";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

/*
 * Change-password form, shared by every role's profile page.
 * Backed by PUT /users/me/password, which re-checks the current
 * password and applies the same policy as sign-up.
 */
export function ChangePasswordCard({ className }: { className?: string }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [attempted, setAttempted] = useState(false);

  const mismatch = attempted && confirm !== next ? "Passwords don't match" : "";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setError("");

    if (!current || !isPasswordValid(next) || confirm !== next) {
      if (!current) setError("Enter your current password.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/users/me/password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          current_password: current,
          new_password: next,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to change password");
      }

      setCurrent("");
      setNext("");
      setConfirm("");
      setAttempted(false);
      toast.success("Password changed", "Use your new password next time you log in.");
    } catch (err) {
      setError(friendlyError(err, "Unable to change password"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      aria-labelledby="change-password-heading"
      className={cn("rounded-xl border border-border bg-card p-6 md:p-8", className)}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-subtle text-primary">
          <KeyRound className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <h2 id="change-password-heading" className="font-semibold">
            Password
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Change the password you use to log in.
          </p>
        </div>
      </div>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        <div>
          <Label htmlFor="current-password">Current password</Label>
          <Input
            id="current-password"
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              type="password"
              autoComplete="new-password"
              value={next}
              onChange={(event) => setNext(event.target.value)}
              aria-describedby="new-password-rules"
            />
          </div>
          <div>
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              aria-invalid={Boolean(mismatch) || undefined}
            />
            {mismatch && <FieldError>{mismatch}</FieldError>}
          </div>
        </div>

        <ul id="new-password-rules" className="grid gap-1.5 text-xs sm:grid-cols-2">
          {passwordRules.map((rule) => {
            const met = rule.test(next);
            return (
              <li
                key={rule.id}
                className={cn(
                  "flex items-center gap-2 transition-colors",
                  met ? "text-success" : "text-muted-foreground"
                )}
              >
                <Check
                  className={cn("h-3.5 w-3.5", met ? "opacity-100" : "opacity-30")}
                  aria-hidden="true"
                />
                {rule.label}
                <span className="sr-only">{met ? "(met)" : "(not met)"}</span>
              </li>
            );
          })}
        </ul>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" loading={saving} loadingText="Saving…">
            Change password
          </Button>
        </div>
      </form>
    </section>
  );
}

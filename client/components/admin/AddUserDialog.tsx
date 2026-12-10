"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Check, Copy, UserPlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FieldError, FieldHint, Input, Label, Select } from "@/components/ui/input";
import { DEPARTMENTS } from "@/lib/departments";
import { friendlyError } from "@/lib/errors";
import { emailProblem, nameProblem } from "@/lib/validation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

type StaffRole = "faculty" | "admin" | "judge";

export type CreatedUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string | null;
  year?: number | null;
  profile_image?: string | null;
  created_at?: string;
};

const ROLE_HELP: Record<StaffRole, string> = {
  faculty: "Creates and runs events, assigns volunteers and judges.",
  admin: "Full access to every event and account.",
  judge: "For outside experts. Faculty members can already be assigned as judges.",
};

/*
 * Creates a faculty, admin or judge account directly, so staff never
 * go through the student sign-up form. The API generates a temporary
 * password and returns it once; the admin shares it and the new user
 * changes it from their profile.
 */
export function AddUserDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (user: CreatedUser) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<StaffRole>("faculty");
  const [department, setDepartment] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{ user: CreatedUser; password: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const firstField = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, saving]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const problem = nameProblem(name) || emailProblem(email);
    if (problem) {
      setError(problem);
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/admin/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role,
          department: role === "faculty" ? department || null : null,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create the account");
      }

      setCreated({ user: data.user, password: data.temporary_password });
      onCreated(data.user);
    } catch (err) {
      setError(friendlyError(err, "Unable to create the account"));
    } finally {
      setSaving(false);
    }
  };

  const copy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(
        `Pedagogy login\nEmail: ${created.user.email}\nTemporary password: ${created.password}\n\nPlease change your password from your profile after logging in.`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm"
      onClick={() => !saving && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-user-title"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle text-primary">
            <UserPlus className="h-5 w-5" aria-hidden="true" />
          </div>
          <Button size="icon-sm" variant="ghost" aria-label="Close" onClick={onClose} disabled={saving}>
            <X aria-hidden="true" />
          </Button>
        </div>

        {created ? (
          <div>
            <h2 id="add-user-title" className="mt-4 text-lg font-semibold tracking-tight">
              Account created
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Share these details with {created.user.name}. The password
              is shown only once — they should change it from their
              profile after logging in.
            </p>

            <dl className="mt-5 space-y-3 rounded-lg border border-border bg-muted/40 p-4 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="mt-0.5 font-medium break-all">{created.user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Temporary password</dt>
                <dd className="mt-0.5 font-mono text-base tracking-wider">{created.password}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
              <Button variant="brand" block onClick={copy}>
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "Copied" : "Copy login details"}
              </Button>
              <Button variant="outline" block onClick={onClose}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="add-user-title" className="mt-4 text-lg font-semibold tracking-tight">
              Add a staff account
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              For faculty, admins and outside judges. Students sign up
              themselves; any student can be made a volunteer from an
              event page.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <Label htmlFor="add-user-name">Full name</Label>
                <Input
                  id="add-user-name"
                  ref={firstField}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="off"
                />
              </div>

              <div>
                <Label htmlFor="add-user-email">Email</Label>
                <Input
                  id="add-user-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="off"
                />
              </div>

              <div>
                <Label htmlFor="add-user-role">Role</Label>
                <Select
                  id="add-user-role"
                  value={role}
                  onChange={(event) => setRole(event.target.value as StaffRole)}
                >
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                  <option value="judge">Judge (outside expert)</option>
                </Select>
                <FieldHint>{ROLE_HELP[role]}</FieldHint>
              </div>

              {role === "faculty" && (
                <div>
                  <Label htmlFor="add-user-department">
                    Department <span className="font-normal text-muted-foreground">(optional)</span>
                  </Label>
                  <Select
                    id="add-user-department"
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                  >
                    <option value="">No department</option>
                    {DEPARTMENTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>
              )}
            </div>

            {error && <FieldError className="mt-4">{error}</FieldError>}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
              <Button type="submit" variant="brand" block loading={saving} loadingText="Creating…">
                Create account
              </Button>
              <Button type="button" variant="outline" block onClick={onClose} disabled={saving}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Gavel,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import { SectionIntro } from "@/components/landing/LandingSections";
import { RevealOnScroll } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const ROLES: {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  can: string[];
}[] = [
  {
    id: "student",
    label: "Students",
    icon: GraduationCap,
    summary: "Find events, register in a tap, carry a QR pass and keep every certificate in one place.",
    can: ["Browse and search upcoming events", "Register and form or join teams", "Show a QR pass at the door", "Get notified about results and announcements", "Download and share verifiable certificates"],
  },
  {
    id: "faculty",
    label: "Faculty",
    icon: Award,
    summary: "Create events and run them end to end, from the first registration to the last certificate.",
    can: ["Create, edit and publish events", "Manage participants and teams", "Scan attendance at the venue", "Assign judges and volunteers", "Publish results and issue certificates"],
  },
  {
    id: "volunteer",
    label: "Volunteers",
    icon: UserCheck,
    summary: "Work the door for the events they are assigned to — nothing more.",
    can: ["See only assigned events", "Scan QR passes with a phone camera", "Look up a participant by name", "Watch the live check-in count"],
  },
  {
    id: "judge",
    label: "Judges",
    icon: Gavel,
    summary: "Score participants or teams against each event's own criteria, from any device.",
    can: ["See only assigned events", "Score against weighted criteria", "Revise their own scores before results are final", "Track how many entries are left"],
  },
  {
    id: "admin",
    label: "Admins",
    icon: ShieldCheck,
    summary: "Oversee every event and every account across the institution.",
    can: ["Manage users and assign roles", "Oversee and moderate all events", "Institution-wide analytics", "Participation by department and event"],
  },
];

export function RolesSection() {
  const [active, setActive] = React.useState(ROLES[0].id);
  const reduced = useReducedMotion();
  const role = ROLES.find((r) => r.id === active) ?? ROLES[0];
  const Icon = role.icon;

  return (
    <section className="border-y border-border bg-muted/30 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          eyebrow="Built for every role"
          title="One system, five workspaces."
          description="Each person signs in to a workspace with exactly the tools their role needs — and none of the ones it shouldn't have."
        />

        <RevealOnScroll className="mt-12">
          <div
            role="tablist"
            aria-label="Roles"
            className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-lg border border-border bg-card p-1"
          >
            {ROLES.map((r) => {
              const selected = r.id === active;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  id={`role-tab-${r.id}`}
                  aria-selected={selected}
                  aria-controls="role-panel"
                  onClick={() => setActive(r.id)}
                  className={cn(
                    "relative shrink-0 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    selected ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="role-tab-pill"
                      className="absolute inset-0 rounded-md bg-primary"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{r.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="role-panel"
            role="tabpanel"
            aria-labelledby={`role-tab-${role.id}`}
            className="mx-auto mt-8 max-w-3xl"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={role.id}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduced ? 0 : 0.25, ease: EASE }}
                className="grid gap-8 rounded-xl border border-border bg-card p-6 sm:grid-cols-[1fr_1.2fr] sm:p-8"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{role.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.summary}</p>
                </div>
                <ul className="space-y-3">
                  {role.can.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

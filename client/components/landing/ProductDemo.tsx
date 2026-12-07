"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Gavel,
  MapPin,
  QrCode,
  ScanLine,
  ShieldCheck,
  Ticket,
  TriangleAlert,
  UserCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

/*
 * Interactive product demo for the landing page.
 *
 * Four small, working replicas of real Pedagogy screens — register,
 * check in, judge, certify — so a visitor can try the product's core
 * loop instead of reading about it. Everything here is local state and
 * clearly labelled sample data; nothing is sent anywhere.
 *
 * Auto-advances until the visitor touches it, then stays put.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const TABS = [
  { id: "register", label: "Register", icon: Ticket },
  { id: "checkin", label: "Check in", icon: ScanLine },
  { id: "judge", label: "Judge", icon: Gavel },
  { id: "certify", label: "Certify", icon: Award },
] as const;

type TabId = (typeof TABS)[number]["id"];

const AUTO_ADVANCE_MS = 7000;

export default function ProductDemo() {
  const reduced = useReducedMotion();
  const [active, setActive] = React.useState<TabId>("register");
  const [interacted, setInteracted] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);

  React.useEffect(() => {
    if (interacted || hovering || reduced) return;

    const timer = window.setTimeout(() => {
      const index = TABS.findIndex((tab) => tab.id === active);
      setActive(TABS[(index + 1) % TABS.length].id);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [active, interacted, hovering, reduced]);

  const select = (id: TabId) => {
    setInteracted(true);
    setActive(id);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onPointerDown={() => setInteracted(true)}
    >
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          </div>

          <span className="truncate text-[11px] font-medium text-muted-foreground">
            Interactive demo · sample data
          </span>

          <span className="w-10" aria-hidden="true" />
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Product demo"
          className="relative flex border-b border-border px-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = tab.id === active;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`demo-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`demo-panel-${tab.id}`}
                onClick={() => select(tab.id)}
                className={cn(
                  "relative flex flex-1 items-center justify-center gap-1.5 px-2 py-3 text-xs font-medium transition-colors sm:text-sm",
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
                {selected && (
                  <motion.span
                    layoutId="demo-tab-underline"
                    className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 40 }
                    }
                  />
                )}
                {selected && !interacted && !reduced && (
                  <motion.span
                    key={`progress-${tab.id}`}
                    className="absolute inset-x-2 -bottom-px h-0.5 origin-left rounded-full bg-primary/40"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hovering ? undefined : 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Panels */}
        <div className="relative h-[22rem] sm:h-[23rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              role="tabpanel"
              id={`demo-panel-${active}`}
              aria-labelledby={`demo-tab-${active}`}
              className="absolute inset-0 p-5 sm:p-6"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
            >
              {active === "register" && <RegisterDemo />}
              {active === "checkin" && <CheckInDemo />}
              {active === "judge" && <JudgeDemo />}
              {active === "certify" && <CertifyDemo />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Register                                                            */
/* ------------------------------------------------------------------ */

function RegisterDemo() {
  const [registered, setRegistered] = React.useState(false);
  const seats = registered ? 87 : 86;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="inline-flex rounded-md bg-brand-subtle px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
            Hackathon · Team of 2–4
          </span>
          <h3 className="mt-2 text-lg font-semibold tracking-tight">
            Hack the Campus 2026
          </h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              20 Dec · 9:30 AM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Innovation Lab
            </span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            24 hours to build something useful for campus life. Teams of
            two to four; mentors on site all night.
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Seats filled</span>
          <span className="tabular font-medium">{seats} / 120</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${(seats / 120) * 100}%` }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </div>
      </div>

      <div className="mt-auto">
        <AnimatePresence mode="wait" initial={false}>
          {registered ? (
            <motion.div
              key="pass"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex items-center gap-4 rounded-lg border border-border bg-muted/40 p-3"
            >
              <FakeQr seed={7} />
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  You&rsquo;re registered
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Show this pass at the door.
                </p>
                <p className="mt-1.5 font-mono text-[11px] tracking-wider text-muted-foreground">
                  PDG-8F2A-41C7
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRegistered(false)}
                className="self-start rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                Reset
              </button>
            </motion.div>
          ) : (
            <motion.div key="cta" exit={{ opacity: 0 }}>
              <button
                type="button"
                onClick={() => setRegistered(true)}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-[background-color,transform] hover:bg-primary/92 active:scale-[0.98]"
              >
                <Ticket className="h-4 w-4" aria-hidden="true" />
                Register for this event
              </button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Try it — you&rsquo;ll get a QR event pass.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Check in                                                            */
/* ------------------------------------------------------------------ */

const ATTENDEES = [
  "Aarav Shah",
  "Diya Patel",
  "Kabir Mehta",
  "Ananya Rao",
  "Vihaan Joshi",
  "Ishita Desai",
  "Reyansh Iyer",
  "Meera Nair",
];

type Scan = { id: number; name: string; duplicate: boolean };

function CheckInDemo() {
  const [scans, setScans] = React.useState<Scan[]>([
    { id: 2, name: "Riya Kapoor", duplicate: false },
    { id: 1, name: "Arjun Singh", duplicate: false },
  ]);
  const [next, setNext] = React.useState(0);
  const [checkedIn, setCheckedIn] = React.useState(41);

  const scan = () => {
    // Every fourth scan replays a pass that was already used, to show
    // the duplicate guard.
    const duplicate = next > 0 && next % 4 === 3;
    const name = duplicate
      ? scans.find((s) => !s.duplicate)?.name ?? ATTENDEES[0]
      : ATTENDEES[next % ATTENDEES.length];

    setScans((previous) =>
      [{ id: Date.now(), name, duplicate }, ...previous].slice(0, 4)
    );
    setNext((n) => n + 1);
    if (!duplicate) setCheckedIn((n) => Math.min(86, n + 1));
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Checked in</p>
          <p className="tabular mt-1 text-3xl font-semibold tracking-tight">
            {checkedIn}
            <span className="text-base font-medium text-muted-foreground"> / 86</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-success/12 px-2 py-1 text-[11px] font-medium text-success">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Gate 2 · live
        </span>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-success"
          initial={false}
          animate={{ width: `${(checkedIn / 86) * 100}%` }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      </div>

      <ul className="mt-4 space-y-2" aria-live="polite">
        <AnimatePresence initial={false}>
          {scans.map((entry) => (
            <motion.li
              key={entry.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                {entry.duplicate ? (
                  <TriangleAlert className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                ) : (
                  <UserCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                )}
                <span className="truncate text-sm font-medium">{entry.name}</span>
              </span>
              <span
                className={cn(
                  "shrink-0 text-[11px] font-medium",
                  entry.duplicate ? "text-warning" : "text-muted-foreground"
                )}
              >
                {entry.duplicate ? "Already checked in" : "Checked in"}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <button
        type="button"
        onClick={scan}
        className="mt-auto inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm font-semibold transition-[background-color,transform] hover:bg-accent active:scale-[0.98]"
      >
        <QrCode className="h-4 w-4" aria-hidden="true" />
        Scan next pass
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Judge                                                               */
/* ------------------------------------------------------------------ */

const CRITERIA = [
  { id: "innovation", label: "Innovation", max: 10 },
  { id: "execution", label: "Execution", max: 10 },
  { id: "presentation", label: "Presentation", max: 10 },
];

function JudgeDemo() {
  const [scores, setScores] = React.useState<Record<string, number>>({
    innovation: 8,
    execution: 7,
    presentation: 6,
  });

  const total = Object.values(scores).reduce((sum, value) => sum + value, 0);
  const max = CRITERIA.reduce((sum, c) => sum + c.max, 0);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Scoring team</p>
          <p className="mt-1 text-lg font-semibold tracking-tight">Team Byte Squad</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="tabular mt-1 text-2xl font-semibold tracking-tight">
            <motion.span
              key={total}
              initial={{ opacity: 0.4, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              {total}
            </motion.span>
            <span className="text-sm font-medium text-muted-foreground"> / {max}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {CRITERIA.map((criterion) => (
          <div key={criterion.id}>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor={`demo-${criterion.id}`} className="font-medium">
                {criterion.label}
              </label>
              <span className="tabular text-xs text-muted-foreground">
                {scores[criterion.id]} / {criterion.max}
              </span>
            </div>
            <input
              id={`demo-${criterion.id}`}
              type="range"
              min={0}
              max={criterion.max}
              value={scores[criterion.id]}
              onChange={(event) =>
                setScores((previous) => ({
                  ...previous,
                  [criterion.id]: Number(event.target.value),
                }))
              }
              className="mt-2 w-full cursor-pointer accent-[var(--primary)]"
            />
          </div>
        ))}
      </div>

      <p className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Each judge scores once per team; results are ranked automatically.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Certify                                                             */
/* ------------------------------------------------------------------ */

function CertifyDemo() {
  const [state, setState] = React.useState<"idle" | "checking" | "verified">("idle");

  React.useEffect(() => {
    if (state !== "checking") return;
    const timer = window.setTimeout(() => setState("verified"), 700);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <div className="flex h-full flex-col">
      <div className="relative overflow-hidden rounded-lg border border-border bg-muted/30 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Certificate of achievement
            </p>
            <p className="mt-3 text-xl font-semibold tracking-tight">Diya Patel</p>
            <p className="mt-1 text-sm text-muted-foreground">
              First place · Hack the Campus 2026
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-primary">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-dashed border-border pt-3 text-[11px] text-muted-foreground">
          <span>Issued 20 Dec 2026</span>
          <span className="font-mono tracking-wider">PDG-7Q4M-2KXA</span>
        </div>
      </div>

      <div className="mt-auto">
        <AnimatePresence mode="wait" initial={false}>
          {state === "verified" ? (
            <motion.div
              key="ok"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex items-center justify-between gap-3 rounded-lg border border-success/30 bg-success/10 px-3 py-2.5"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-success">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                Genuine certificate
              </span>
              <button
                type="button"
                onClick={() => setState("idle")}
                className="rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                Reset
              </button>
            </motion.div>
          ) : (
            <motion.div key="verify" exit={{ opacity: 0 }}>
              <button
                type="button"
                onClick={() => setState("checking")}
                disabled={state === "checking"}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-[background-color,transform] hover:bg-primary/92 active:scale-[0.98] disabled:opacity-70"
              >
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                {state === "checking" ? "Checking…" : "Verify this certificate"}
              </button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Anyone — an employer, another college — can check a code.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A deterministic stand-in for a QR code (decorative)                 */
/* ------------------------------------------------------------------ */

function FakeQr({ seed }: { seed: number }) {
  const size = 11;
  const cells: boolean[] = [];
  let x = seed;

  for (let i = 0; i < size * size; i += 1) {
    x = (x * 9301 + 49297) % 233280;
    cells.push(x / 233280 > 0.5);
  }

  const isFinder = (r: number, c: number) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  return (
    <div
      className="grid h-16 w-16 shrink-0 gap-px rounded-md bg-white p-1.5"
      style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
      aria-hidden="true"
    >
      {cells.map((on, i) => {
        const r = Math.floor(i / size);
        const c = i % size;
        return (
          <span
            key={i}
            className={cn(
              "rounded-[1px]",
              isFinder(r, c) || on ? "bg-[oklch(0.2_0.03_280)]" : "bg-transparent"
            )}
          />
        );
      })}
    </div>
  );
}

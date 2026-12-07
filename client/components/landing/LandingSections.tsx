"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  FileSpreadsheet,
  FlaskConical,
  Mic2,
  Minus,
  Plus,
  Presentation,
  Trophy,
  Wrench,
  X,
  Check,
  Search,
} from "lucide-react";

import { RevealOnScroll, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
}) {
  return (
    <RevealOnScroll
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : ""
      )}
    >
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}

/* ------------------------------------------------------------------ */
/* Problem → solution                                                  */
/* ------------------------------------------------------------------ */

const BEFORE = [
  "A Google Form for registrations, a spreadsheet to clean it up",
  "Paper attendance sheets passed around the hall",
  "Judges scoring on paper, totals added up by hand",
  "Certificates designed and emailed one by one, weeks later",
  "No way to prove a certificate is genuine",
];

const AFTER = [
  "One registration page per event, with seat limits enforced",
  "A QR pass per student, scanned at the door in a second",
  "Judges score on their phones; rankings calculate themselves",
  "Certificates for winners and participants in one click",
  "Every certificate has a code anyone can verify online",
];

export function ProblemSection() {
  return (
    <section className="border-y border-border bg-muted/30 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          eyebrow="Why Pedagogy"
          title="Campus events run on spreadsheets and goodwill."
          description="Every fest, hackathon and workshop rebuilds the same paperwork from scratch. Pedagogy replaces it with one system that every role shares."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <RevealOnScroll>
            <div className="h-full rounded-xl border border-border bg-card p-6 sm:p-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                Today
              </p>
              <ul className="mt-5 space-y-3.5">
                {BEFORE.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive/70" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <div className="h-full rounded-xl border border-primary/25 bg-card p-6 shadow-sm ring-1 ring-primary/10 sm:p-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                With Pedagogy
              </p>
              <ul className="mt-5 space-y-3.5">
                {AFTER.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Use cases                                                           */
/* ------------------------------------------------------------------ */

const USE_CASES = [
  {
    icon: Code2,
    title: "Hackathons",
    text: "Team formation, judging criteria, ranked results and winner certificates.",
  },
  {
    icon: Trophy,
    title: "Coding contests & quizzes",
    text: "Individual registration with seat limits and fast results.",
  },
  {
    icon: Wrench,
    title: "Workshops",
    text: "Capacity-limited sign-ups and participation certificates for everyone who attended.",
  },
  {
    icon: Mic2,
    title: "Seminars & guest lectures",
    text: "Quick QR check-in for large audiences, attendance you can report on.",
  },
  {
    icon: Presentation,
    title: "Paper presentations",
    text: "Criteria-based scoring by multiple judges, averaged fairly.",
  },
  {
    icon: FlaskConical,
    title: "Department fests",
    text: "Many events under one roof, each with its own organisers and volunteers.",
  },
];

export function UseCasesSection() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          eyebrow="Use cases"
          title="Built for the events colleges actually run."
        />

        <Stagger onScroll className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <StaggerItem key={useCase.title} className="group bg-card p-6 transition-colors duration-300 hover:bg-muted/40">
                <Icon
                  className="h-5 w-5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-semibold">{useCase.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {useCase.text}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "Do students need to install an app?",
    a: "No. Pedagogy runs in the browser on any phone or laptop. A student's QR pass is on their registration page, ready to show at the door.",
  },
  {
    q: "How does QR check-in work?",
    a: "Every registration gets a unique code. Faculty or assigned volunteers scan it with their phone camera from the event's scanner page. A pass can only be checked in once — a second scan is flagged straight away.",
  },
  {
    q: "Can a certificate be faked?",
    a: "Each certificate carries a unique code. Anyone can enter it on the verification page to confirm who it was issued to, for which event and when.",
  },
  {
    q: "Who can create events?",
    a: "Faculty create and manage their own events. Admins can see and manage every event, and assign people as judges or volunteers. Students can never give themselves a privileged role.",
  },
  {
    q: "Does it handle team events?",
    a: "Yes. Organisers set the minimum and maximum team size; students register, then create or join a team with a code. Judges score each team once.",
  },
  {
    q: "How is student data protected?",
    a: "Passwords are hashed, sessions use secure HTTP-only cookies, and every request is checked against the user's role and their relationship to the event — a judge only sees the events they are judging.",
  },
];

export function FaqSection() {
  const [open, setOpen] = React.useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-20 border-t border-border px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionIntro
          align="left"
          eyebrow="FAQ"
          title="Questions colleges ask first."
          description={
            <>
              Something else on your mind?{" "}
              <Link href="/register" className="font-medium text-primary underline-offset-4 hover:underline">
                Create an account
              </Link>{" "}
              and explore it yourself.
            </>
          }
        />

        <div className="divide-y divide-border border-y border-border">
          {FAQS.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div key={faq.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-trigger-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[0.9375rem] font-medium transition-colors hover:text-primary"
                  >
                    {faq.q}
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-12 text-sm leading-relaxed text-muted-foreground">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Certificate lookup                                                  */
/* ------------------------------------------------------------------ */

export function VerifyStrip() {
  return (
    <section className="px-4 pb-8 sm:px-6">
      <RevealOnScroll className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Received a Pedagogy certificate?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Check that it is genuine with the code printed on it.
          </p>
        </div>
        <VerifyForm />
      </RevealOnScroll>
    </section>
  );
}

export function VerifyForm({ className }: { className?: string }) {
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) {
      setError("Enter the code printed on the certificate.");
      return;
    }
    window.location.assign(`/verify/${encodeURIComponent(cleaned)}`);
  };

  return (
    <form onSubmit={submit} className={cn("w-full sm:w-auto", className)} noValidate>
      <div className="flex w-full gap-2 sm:w-[26rem]">
        <label htmlFor="verify-code" className="sr-only">
          Certificate code
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="verify-code"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError("");
            }}
            placeholder="Certificate code"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? "verify-code-error" : undefined}
            className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 font-mono text-sm tracking-wide placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground"
          />
        </div>
        <Button type="submit" variant="outline">
          Verify
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      {error && (
        <p id="verify-code-error" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

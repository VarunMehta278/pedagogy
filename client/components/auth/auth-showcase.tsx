"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, QrCode } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
 * Decorative layer for the brand side of the login and register
 * pages: a faint grid, nothing that moves.
 * Everything here is aria-hidden and pointer-events-none.
 */
export function AuthDecor() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="grid-pattern absolute inset-0 opacity-[0.12]" />
    </div>
  );
}

/*
 * A floating "event pass" — shows the product's core object instead
 * of describing it.
 */
export function AuthPassCard({
  title = "AI & ML Hackathon",
  name = "Your event pass",
}: {
  title?: string;
  name?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="relative z-10 w-full max-w-xs"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
    >
      <div className="rounded-2xl bg-white/[0.07] p-px shadow-2xl ring-1 ring-white/15">
        <div className="rounded-[calc(1.125rem-1px)] p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                {name}
              </p>
              <p className="mt-1.5 text-base font-semibold text-white">{title}</p>
              <p className="mt-1 text-xs text-white/70">Innovation Lab · 9:30 AM</p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-[oklch(0.25_0.08_280)] shadow-lg">
              <QrCode className="h-9 w-9" aria-hidden="true" />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-dashed border-white/25 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Registered
            </span>
            <span className="font-mono text-[11px] tracking-wider text-white/70">PDG-8F2A-41C7</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

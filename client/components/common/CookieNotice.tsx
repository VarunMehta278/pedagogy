"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cookie } from "lucide-react";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "pedagogy-cookie-notice";
const VERSION = "1";

/*
 * Cookie notice.
 *
 * Pedagogy sets exactly one cookie — the sign-in session — which is
 * strictly necessary, so there is nothing to opt in to or out of.
 * This is therefore a notice with a single acknowledgement rather than
 * an accept/reject dialog: offering a "reject" that changes nothing
 * would be misleading. If optional cookies (analytics, etc.) are ever
 * added, this must become a real consent choice and block them until
 * accepted.
 */
function readDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === VERSION;
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};

export function CookieNotice() {
  const reduced = useReducedMotion();
  // Server render and first client render agree on "hidden"; the real
  // value is read only on the client, so there is no hydration mismatch.
  const storedDismissed = useSyncExternalStore(noopSubscribe, readDismissed, () => true);
  const [dismissedNow, setDismissedNow] = useState(false);

  const visible = !storedDismissed && !dismissedNow;

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, VERSION);
    } catch {
      /* private mode: just hide it for this visit */
    }
    setDismissedNow(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : 0.8 }}
          className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
        >
          <div className="rounded-xl border border-border bg-card p-4 shadow-xl">
            <div className="flex gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                We use one essential cookie to keep you signed in. No
                tracking or advertising cookies.{" "}
                <Link
                  href="/privacy#cookies"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Learn more
                </Link>
              </p>
            </div>
            <div className="mt-3 flex justify-end">
              <Button size="sm" variant="brand" onClick={dismiss}>
                Got it
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

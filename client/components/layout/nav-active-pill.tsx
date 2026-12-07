"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

/*
 * The highlighted background behind the current nav item. It shares a
 * layoutId, so when the active item changes within the same mounted
 * nav it glides across instead of jumping; on a fresh mount it pops
 * in with a short spring.
 */
export function NavActivePill({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span aria-hidden="true" className={cn("absolute inset-0", className)} />;
  }

  return (
    <motion.span
      aria-hidden="true"
      layoutId="nav-active-pill"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className={cn("absolute inset-0", className)}
    />
  );
}

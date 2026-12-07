"use client";

import * as React from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

/*
 * Thin wrappers over framer-motion so pages never hand-write
 * variants. Every one of them checks useReducedMotion and collapses
 * to a plain render, so a visitor who has asked their system to
 * stop animating things gets a static page rather than a faster
 * animated one.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function FadeIn({
  children,
  delay = 0,
  y = 12,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/*
 * Reveals once, when it scrolls into view. `amount: 0.15` fires
 * when a sliver is visible rather than waiting for the whole block,
 * which otherwise makes tall sections feel like they load late.
 */
export function RevealOnScroll({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const listVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export function Stagger({
  children,
  className,
  onScroll = false,
}: {
  children: React.ReactNode;
  className?: string;
  onScroll?: boolean;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={listVariants}
      initial="hidden"
      {...(onScroll
        ? { whileInView: "show", viewport: { once: true, amount: 0.1 } }
        : { animate: "show" })}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
 * v2 motion primitives
 * ------------------------------------------------------------------ */

/*
 * Counts a number up from zero the first time it scrolls into view.
 * Anything that is not a plain number (or a number with a short
 * prefix/suffix like "95%" or "2K+") is rendered as-is.
 */
function parseCountValue(value: number | string) {
  if (typeof value === "number") {
    return { prefix: "", target: value, suffix: "", decimals: 0 };
  }
  const match = /^(\D*?)(\d+(?:\.\d+)?)(\D*)$/.exec(value.trim());
  if (!match) return null;
  const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;
  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
    decimals,
  };
}

export function CountUp({
  value,
  duration = 1.2,
  className,
}: {
  value: number | string;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const parsed = parseCountValue(value);
  const target = parsed ? parsed.target : null;

  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (latest) =>
    parsed
      ? `${parsed.prefix}${latest.toLocaleString("en-IN", {
          minimumFractionDigits: parsed.decimals,
          maximumFractionDigits: parsed.decimals,
        })}${parsed.suffix}`
      : String(value)
  );

  React.useEffect(() => {
    if (target === null || reduced || !inView) return;
    const controls = animate(motionValue, target, {
      duration,
      ease: EASE,
    });
    return () => controls.stop();
  }, [target, reduced, inView, duration, motionValue]);

  if (!parsed || reduced) {
    return (
      <span ref={ref} className={className}>
        {typeof value === "number" ? value.toLocaleString("en-IN") : value}
      </span>
    );
  }

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}

/*
 * Reveals a headline word by word. `accent` is an optional trailing
 * phrase that gets the animated brand gradient.
 */
export function WordReveal({
  text,
  accent,
  className,
  delay = 0,
}: {
  text: string;
  accent?: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const accentWords = accent ? accent.split(" ") : [];

  if (reduced) {
    return (
      <span className={className}>
        {text}
        {accent && (
          <>
            {" "}
            <span className="text-gradient-brand">{accent}</span>
          </>
        )}
      </span>
    );
  }

  const all = [
    ...words.map((w) => ({ w, accent: false })),
    ...accentWords.map((w) => ({ w, accent: true })),
  ];

  return (
    <span className={className}>
      {all.map(({ w, accent: isAccent }, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${isAccent ? "text-gradient-animated" : ""}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.7, delay: delay + i * 0.06, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < all.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/*
 * Pointer-tracking spotlight. Spread the returned handler onto any
 * element that has `group relative overflow-hidden`, and render
 * <SpotlightLayer /> as its first child.
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  return React.useCallback((event: React.MouseEvent<T>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);
}

export function SpotlightLayer() {
  return (
    <div
      aria-hidden="true"
      className="spotlight pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

/*
 * Gentle 3D tilt toward the pointer, for hero showcase pieces only.
 */
export function Tilt({
  children,
  className,
  max = 6,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springX = useSpring(rx, { stiffness: 150, damping: 18 });
  const springY = useSpring(ry, { stiffness: 150, damping: 18 });

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/*
 * Route-level fade used by app/template.tsx. Opacity only — a
 * transform here would become the containing block for every
 * position:fixed element on the page (drawers, toasts, modals).
 */
export function PageFade({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <motion.div
      className="flex min-h-full flex-1 flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

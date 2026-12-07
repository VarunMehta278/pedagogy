"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useSpotlight } from "@/components/motion/reveal";

/*
 * `interactive` adds the hover lift. It is opt-in because a card
 * that rises under the cursor but does nothing when clicked is a
 * small lie about what the interface does.
 */
export function Card({
  className,
  interactive = false,
  children,
  onMouseMove,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  const track = useSpotlight();

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card text-card-foreground",
        /*
         * The easing matters more than the duration here: quint-out
         * leaves fast and settles slowly, so the lift feels weighted
         * rather than linear.
         */
        "shadow-xs transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        interactive &&
          "group/card relative isolate overflow-hidden hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-md",
        className
      )}
      onMouseMove={
        interactive
          ? (event) => {
              track(event);
              onMouseMove?.(event);
            }
          : onMouseMove
      }
      {...props}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />
      )}
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-semibold leading-tight", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center gap-3 p-6 pt-0", className)} {...props} />
  );
}

"use client";

import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { CountUp, useSpotlight } from "@/components/motion/reveal";

/*
 * The metric tile used on all four dashboards. The icon sits in a
 * tinted square rather than floating, and the number uses tabular
 * figures so a row of tiles lines up.
 */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "brand",
  className,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: LucideIcon;
  tone?: "brand" | "violet" | "success" | "warning" | "info" | "destructive";
  className?: string;
}) {
  const tones: Record<string, string> = {
    brand: "bg-brand-subtle text-primary",
    violet: "bg-violet-subtle text-violet",
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning",
    info: "bg-info/12 text-info",
    destructive: "bg-destructive/12 text-destructive",
  };

  const track = useSpotlight();
  const animatable =
    typeof value === "number" ||
    (typeof value === "string" && /^\D{0,2}\d[\d.]*\D{0,3}$/.test(value));

  return (
    <div
      onMouseMove={track}
      className={cn(
        "group relative isolate overflow-hidden rounded-2xl border border-border bg-card p-5",
        "shadow-xs transition-[box-shadow,border-color] duration-300 ease-out hover:border-foreground/15 hover:shadow-md",
        className
      )}
    >
      {/* A glow that follows the pointer while hovered. */}
      <div
        className="spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* A hairline of brand colour along the top edge on hover. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 ease-out group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>

          <p className="tabular mt-2 text-3xl font-bold tracking-tight text-foreground">
            {animatable ? (
              <CountUp value={value as number | string} />
            ) : (
              value
            )}
          </p>

          {hint && (
            <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>
          )}
        </div>

        {Icon && (
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-105",
              tones[tone]
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}

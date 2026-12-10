"use client";

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/*
 * Event and profile photos are links to images hosted anywhere, often
 * multi-megabyte originals. Going through next/image means Vercel
 * resizes each one to the size it is shown at and serves it as
 * AVIF/WebP — typically 10–30x smaller — and lazy-loads it unless it is
 * the page's main image (`priority`).
 *
 * The parent must be `relative` with a fixed size (the image fills it).
 * Anything that isn't an https link (older records) falls back to a
 * plain lazy <img loading="lazy" decoding="async">, and a broken link shows `fallback` instead.
 */
export function RemoteImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  fallback = null,
}: {
  src?: string | null;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fallback?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <>{fallback}</>;

  if (!src.startsWith("https://")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- non-https legacy link; can't be optimised
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={70}
      priority={priority}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}

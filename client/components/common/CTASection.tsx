import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/motion/reveal";

/*
 * Closing call to action. The panel is always the dark brand surface
 * in both themes, so its text is always white.
 */
export default function CTASection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <RevealOnScroll className="mx-auto max-w-6xl">
        <div className="bg-brand-panel relative isolate overflow-hidden rounded-2xl px-6 py-14 text-white sm:px-12 sm:py-16">
          <div className="grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-[0.12]" aria-hidden="true" />

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Run your next event on Pedagogy.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                Create an account to browse and register for events. Faculty
                and admin access is set up by your institution.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                size="lg"
                className="group bg-white text-[oklch(0.22_0.06_278)] hover:bg-white/90"
                asChild
              >
                <Link href="/register">
                  Create an account
                  <ArrowRight
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10"
                asChild
              >
                <Link href="/events">Browse events</Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

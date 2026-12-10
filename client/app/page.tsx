
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturesSection from "@/components/common/FeaturesSection";
import HowItWorks from "@/components/common/HowItWorks";
import EventsSection from "@/components/events/EventSection";
import CTASection from "@/components/common/CTASection";
import ProductDemo from "@/components/landing/ProductDemo";
import {
  FaqSection,
  ProblemSection,
  UseCasesSection,
  VerifyStrip,
} from "@/components/landing/LandingSections";
import { RolesSection } from "@/components/landing/RolesSection";
import { Button } from "@/components/ui/button";
import { FadeIn, WordReveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/*
 * The landing page tells one story, top to bottom:
 *   what it is (hero + live demo) → why it's needed (problem) →
 *   what it does (features) → how it works → who it's for (use cases,
 *   roles) → proof it's live (real upcoming events) → objections (FAQ)
 *   → act (CTA). No invented numbers, logos or testimonials.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main" className="min-h-screen bg-background text-foreground">
        {/* HERO */}
        <section className="relative isolate overflow-hidden">
          <div className="bg-aurora pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div className="grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />

          <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <FadeIn>
                  <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                    Event management for colleges
                  </p>
                </FadeIn>

                <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.4rem]">
                  <WordReveal
                    text="Every campus event, from registration to"
                    accent="certificate."
                    delay={0.05}
                  />
                </h1>

                <FadeIn delay={0.35}>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Pedagogy gives students, faculty, volunteers, judges and
                    admins one place to run hackathons, workshops and fests —
                    with QR check-in, live judging and certificates anyone can
                    verify.
                  </p>
                </FadeIn>

                <FadeIn delay={0.45}>
                  {/*
                    One call to action across the whole page: "Get started
                    free" → sign-up. Browsing events is offered as a quiet
                    text link, not a competing button.
                  */}
                  <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <Button variant="brand" size="lg" className="group" asChild>
                      <Link href="/register">
                        Get started free
                        <ArrowRight
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                    <Link
                      href="/events"
                      className="text-center text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      or browse upcoming events
                    </Link>
                  </div>
                </FadeIn>

                <FadeIn delay={0.55}>
                  <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    {["No app to install", "Works on any phone", "Role-based access"].map((item) => (
                      <li key={item} className="inline-flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </div>

              <FadeIn delay={0.2} y={20}>
                <ProductDemo />
              </FadeIn>
            </div>
          </div>
        </section>

        <ProblemSection />

        <div id="features" className="scroll-mt-20">
          <FeaturesSection />
        </div>

        <div id="how-it-works" className="scroll-mt-20">
          <HowItWorks />
        </div>

        <UseCasesSection />

        <RolesSection />

        <EventsSection />

        <FaqSection />

        <VerifyStrip />

        <CTASection />
      </main>

      <Footer />
    </>
  );
}

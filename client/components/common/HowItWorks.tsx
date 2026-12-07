"use client";

import { CalendarPlus, UserPlus, QrCode, Award } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { RevealOnScroll, Stagger, StaggerItem } from "@/components/motion/reveal";

const steps = [
  {
    number: "01",
    icon: CalendarPlus,
    title: "Create an Event",
    description:
      "Faculty publish an event with its schedule, venue, rules, team size and participant limit.",
  },
  {
    number: "02",
    icon: UserPlus,
    title: "Students Register",
    description:
      "Students discover the event, register in a tap and get a personal QR event pass.",
  },
  {
    number: "03",
    icon: QrCode,
    title: "Verify & Attend",
    description:
      "Volunteers scan passes at the venue and attendance is recorded instantly.",
  },
  {
    number: "04",
    icon: Award,
    title: "Results & Certificates",
    description:
      "Judges score, results are published, and certificates are issued in one click.",
  },
];

export default function HowItWorks() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6">

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">
            How it works
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            From registration to recognition
          </h2>

          <p className="mt-4 text-muted-foreground">
            Every stage of an event, connected in one workflow.
          </p>
        </RevealOnScroll>

        {/* Steps */}
        <Stagger onScroll className="relative mt-16 grid gap-10 md:grid-cols-4">
          {/* Connecting line — draws itself left to right */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-border md:block" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-gradient-brand"
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </div>

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <StaggerItem key={step.number} className="group relative flex flex-col items-center text-center">
                {/* Icon */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-card shadow-xs transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                  <Icon
                    className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {Number(step.number)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-base font-semibold">{step.title}</h3>

                {/* Description */}
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

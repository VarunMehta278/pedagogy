import {
  Award,
  BarChart3,
  Bell,
  CalendarDays,
  QrCode,
  Users,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionIntro } from "@/components/landing/LandingSections";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: CalendarDays,
    title: "Event management",
    description:
      "Create individual or team events with schedules, venues, rules, deadlines and seat limits — then publish when ready.",
    wide: true,
  },
  {
    icon: QrCode,
    title: "QR attendance",
    description:
      "Every registration gets a unique pass. Scans are instant and a pass can never be used twice.",
  },
  {
    icon: Award,
    title: "Verifiable certificates",
    description:
      "Winner and participation certificates as PDFs, each with a code anyone can check online.",
  },
  {
    icon: Users,
    title: "Teams & judging",
    description:
      "Students form teams with a join code; judges score each team against the event's own criteria.",
  },
  {
    icon: Bell,
    title: "Notifications",
    description:
      "Registration confirmations, announcements and results reach participants automatically.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Registrations, attendance and participation across events and departments, for admins.",
    wide: true,
  },
];

export default function FeaturesSection() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          eyebrow="Features"
          title="Everything an event needs, nothing it doesn't."
          description="From the first registration to the last certificate, every step happens in the same place."
        />

        <Stagger onScroll className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <StaggerItem
                key={feature.title}
                className={cn("h-full", feature.wide && "lg:col-span-2")}
              >
                <Card interactive className="h-full p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle text-primary transition-colors duration-300 group-hover/card:bg-primary group-hover/card:text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-semibold">{feature.title}</h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

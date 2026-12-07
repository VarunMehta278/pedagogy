import { CountUp, Stagger, StaggerItem } from "@/components/motion/reveal";

/*
 * Product facts, not traction claims. Every number here is true of
 * the software itself, so the page stays honest when it is shown to
 * a college that has not used it yet.
 */
const stats = [
  {
    value: "5",
    label: "Roles, each with its own workspace",
  },
  {
    value: "1",
    label: "Tap to check a student in",
  },
  {
    value: "0",
    label: "Paper registers or spreadsheets",
  },
  {
    value: "100%",
    label: "Certificates verifiable online",
  },
];

export default function StatsSection() {
  return (
    <section className="relative bg-muted/30">
      <Stagger
        onScroll
        className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0"
      >
        {stats.map((stat) => (
          <StaggerItem
            key={stat.label}
            className="group flex flex-col items-center justify-center px-6 py-10 text-center"
          >
            <p className="tabular text-4xl font-bold tracking-tight text-gradient-brand transition-transform duration-300 group-hover:scale-110 sm:text-5xl">
              <CountUp value={stat.value} />
            </p>

            <p className="mt-2 max-w-[12rem] text-sm text-muted-foreground">
              {stat.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

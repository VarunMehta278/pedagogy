import { PageFade } from "@/components/motion/reveal";

/*
 * A template re-mounts on every navigation (a layout does not), so
 * each route change gets a short fade-in.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageFade>{children}</PageFade>;
}

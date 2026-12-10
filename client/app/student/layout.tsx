import type { Metadata } from "next";

/* Signed-in workspace: titled for the browser tab, never indexed. */
export const metadata: Metadata = {
  title: "Student dashboard",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

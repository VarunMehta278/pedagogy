import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificate verification",
  description: "Check whether a Pedagogy certificate is genuine.",
  // Each lookup page is about one person's certificate; keep them out of search.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

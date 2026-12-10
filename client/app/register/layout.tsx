import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your student account",
  description:
    "Sign up for Pedagogy to register for campus events, get a QR event pass and collect verifiable certificates.",
  alternates: { canonical: "/register" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming events",
  description:
    "Hackathons, workshops, competitions and talks open for registration on Pedagogy. Register in a tap and get your QR event pass.",
  alternates: { canonical: "/events" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

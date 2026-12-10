import Link from "next/link";
import { BadgeCheck } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { VerifyForm } from "@/components/landing/LandingSections";

export const metadata = {
  alternates: { canonical: "/verify" },
  title: "Verify a certificate",
};

/*
 * The certificate lookup. /verify/<code> already showed a single
 * certificate, but there was no page to type a code into — the only
 * way in was a link.
 */
export default function VerifyLookupPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex flex-1 items-center px-4 py-20 sm:px-6">
        <div className="mx-auto w-full max-w-lg text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-subtle text-primary">
            <BadgeCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">
            Verify a certificate
          </h1>
          <p className="mt-3 text-muted-foreground">
            Enter the code printed at the bottom of a Pedagogy certificate to
            confirm who it was issued to and for which event.
          </p>
          <div className="mt-8 flex justify-center">
            <VerifyForm />
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Looking for your own certificates?{" "}
            <Link href="/login?redirect=%2Fstudent%2Fcertificates" className="font-medium text-primary underline-offset-4 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

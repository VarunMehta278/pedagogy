import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-1 items-center justify-center bg-background px-6 py-20">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-subtle text-primary">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-semibold text-primary">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          This page doesn&rsquo;t exist
        </h1>
        <p className="mt-3 text-muted-foreground">
          The link may be old, or the event may have been removed.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="brand" asChild>
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/events">Browse events</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const LEGAL_CONTACT_EMAIL = "varun.mehta2705@gmail.com";
export const LEGAL_OPERATOR = "Varun Mehta";
export const LEGAL_LAST_UPDATED = "10 December 2026";

export type LegalSection = {
  id: string;
  title: string;
  body: React.ReactNode;
};

/*
 * Shared shell for the Privacy Policy and Terms pages: a readable
 * column of prose with an "On this page" index beside it on wide
 * screens.
 */
export function LegalPage({
  title,
  intro,
  sections,
  otherPage,
}: {
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  otherPage: { href: string; label: string };
}) {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1 px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[14rem_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              <ol className="mt-4 space-y-2 border-l border-border text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <p className="text-sm font-semibold text-primary">Legal</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: {LEGAL_LAST_UPDATED}
            </p>

            <div className="mt-8 text-[0.9375rem] leading-7 text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline">
              {intro}
            </div>

            <div className="mt-10 space-y-10">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-24"
                >
                  <h2
                    id={`${section.id}-title`}
                    className="text-lg font-semibold tracking-tight text-foreground"
                  >
                    <span className="tabular mr-2 text-muted-foreground">
                      {index + 1}.
                    </span>
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-[0.9375rem] leading-7 text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              Questions about this page? Email{" "}
              <a
                href={`mailto:${LEGAL_CONTACT_EMAIL}`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {LEGAL_CONTACT_EMAIL}
              </a>
              . See also our{" "}
              <Link
                href={otherPage.href}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {otherPage.label}
              </Link>
              .
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}

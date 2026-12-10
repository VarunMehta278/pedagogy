"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import { dashboardPathForRole, getSession, type AuthUser } from "@/lib/auth";

const NAV_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /*
   * Public pages are visited by signed-in people too. Showing them
   * "Log in" and "Get started" is a dead end, so once the shared
   * session check answers, they get a link back to their workspace.
   */
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let active = true;
    getSession().then((session) => {
      if (active && session.state === "authenticated") setUser(session.user);
    });
    return () => {
      active = false;
    };
  }, []);

  const dashboardHref = user ? dashboardPathForRole(user.role) : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the viewport grows back to desktop.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/85 backdrop-blur-md"
          : "border-transparent bg-background/0"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 ease-out group-hover:scale-105">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </div>

          <span className="font-semibold tracking-tight">Pedagogy</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />

          {dashboardHref ? (
            <Button variant="brand" size="sm" asChild>
              <Link href={dashboardHref} className="hidden sm:inline-flex">
                Go to dashboard
              </Link>
            </Button>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary sm:block"
              >
                Log in
              </Link>

              <Button variant="brand" size="sm" asChild>
                <Link href="/register" className="hidden sm:inline-flex">
                  Get started free
                </Link>
              </Button>
            </>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t bg-background/95 backdrop-blur-md transition-[max-height] duration-300 ease-out md:hidden",
          menuOpen ? "max-h-96 border-border" : "max-h-0 border-transparent"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-2 flex items-center justify-between gap-3 border-t border-border pt-4">
            {dashboardHref ? (
              <span className="truncate text-sm text-muted-foreground">
                Signed in as {user?.name}
              </span>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary"
              >
                Log in
              </Link>
            )}

            <ThemeToggle />
          </div>

          <Button variant="brand" size="md" block className="mt-1" asChild>
            <Link
              href={dashboardHref ?? "/register"}
              onClick={() => setMenuOpen(false)}
            >
              {dashboardHref ? "Go to dashboard" : "Get started free"}
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

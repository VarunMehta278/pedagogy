"use client";

import {
  Gavel,
  UserRound,
  CalendarDays,
  CalendarPlus,
  LayoutDashboard,
  LogOut,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import { NavActivePill } from "@/components/layout/nav-active-pill";
import { useHasAssignments } from "@/hooks/use-assignments";
import { clearSession } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5001/api";

const navigation = [
  {
    label: "Dashboard",
    href: "/faculty/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Events",
    href: "/faculty/events",
    icon: CalendarDays,
  },
  {
    label: "Create Event",
    href: "/faculty/events/create",
    icon: CalendarPlus,
  },
];

export default function FacultyNavigation() {
  const pathname = usePathname();

  // Faculty can be assigned to judge colleagues' events.
  const isJudge = useHasAssignments("judge");
  const items = isJudge
    ? [...navigation, { label: "Judging", href: "/judge/dashboard", icon: Gavel }]
    : navigation;
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      /* Drop the shared session so /login does not forward back in. */
      clearSession();
      router.replace("/login");
      router.refresh();
    }
  };

  const isActive = (href: string) => {
    if (href === "/faculty/dashboard") {
      return pathname === href;
    }

    if (href === "/faculty/events") {
      return (
        pathname === "/faculty/events" ||
        (pathname.startsWith("/faculty/events/") &&
          pathname !== "/faculty/events/create")
      );
    }

    if (href === "/faculty/events/create") {
      return pathname === href;
    }

    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* DESKTOP / MAIN HEADER */}

        <div className="flex h-16 items-center justify-between gap-4">
          {/* BRAND */}

          <Link
            href="/faculty/dashboard"
            className="flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap size={17} aria-hidden="true" />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-tight text-foreground">
                Pedagogy
              </p>

              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Faculty
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {active && (
                    <NavActivePill className="rounded-lg bg-primary shadow-xs" />
                  )}
                  <Icon size={16} aria-hidden="true" className="relative" />
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* THEME + LOGOUT */}

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <Link
              href="/profile"
              aria-label="Your profile"
              title="Your profile"
              aria-current={pathname === "/profile" ? "page" : undefined}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                pathname === "/profile" && "bg-accent text-foreground"
              )}
            >
              <UserRound size={17} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground shadow-xs transition-colors duration-200 hover:border-primary/40 hover:bg-accent/60"
            >
              <LogOut size={16} aria-hidden="true" />

              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}

        <nav className="flex gap-1.5 overflow-x-auto pb-3 md:hidden" aria-label="Faculty navigation">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Icon size={14} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { getSession, guardRole, type UserRole } from "@/lib/auth";

/*
 * Sends people who should not be on a page somewhere sensible:
 * signed-out visitors to login (remembering where they were going),
 * signed-in users with the wrong role to their own dashboard.
 *
 * The API is what actually enforces access — this only stops a
 * student from staring at an empty admin page full of 403 errors.
 * An unreachable API is left to the page's own error state rather
 * than treated as "signed out".
 */
export function useRoleGuard(allowed: UserRole[]) {
  const router = useRouter();
  const pathname = usePathname();
  const key = allowed.join(",");

  useEffect(() => {
    let active = true;

    getSession().then((session) => {
      if (!active || session.state === "unreachable") return;

      const user = session.state === "authenticated" ? session.user : null;
      const redirect = guardRole(user, key.split(",") as UserRole[], pathname);

      if (redirect) router.replace(redirect);
    });

    return () => {
      active = false;
    };
  }, [key, pathname, router]);
}

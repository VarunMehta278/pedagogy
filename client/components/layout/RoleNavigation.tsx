"use client";

import AdminNavigation from "@/components/layout/AdminNavigation";
import FacultyNavigation from "@/components/layout/FacultyNavigation";
import JudgeNavigation from "@/components/layout/JudgeNavigation";
import StudentNavigation from "@/components/layout/StudentNavigation";
import VolunteerNavigation from "@/components/layout/VolunteerNavigation";

/*
 * The right workspace navigation for whoever is signed in. Used by
 * pages every role shares (the profile page), so nobody lands on a
 * page with a bare header and no way back into their workspace.
 */
export default function RoleNavigation({
  role,
}: {
  role?: string | null;
}) {
  switch (role) {
    case "student":
      return <StudentNavigation />;
    case "faculty":
      return <FacultyNavigation />;
    case "admin":
      return <AdminNavigation />;
    case "judge":
      return <JudgeNavigation />;
    case "volunteer":
      return <VolunteerNavigation />;
    default:
      // Role not known yet: hold the header's space so nothing jumps.
      return <div className="h-16 border-b border-border" aria-hidden="true" />;
  }
}

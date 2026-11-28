export type UserRole = "super_admin" | "organization_admin" | "team_lead" | "member";

export type MemberRole = "Organization Admin" | "Team Lead" | "Member";

export type UserStatus = "Active" | "Inactive" | "Pending";

export const ROLE_LABELS: Record<UserRole, { label: string; description: string; initials: string; section: string; supportHref: string }> = {
  super_admin: {
    label: "Super Admin",
    description: "Platform Owner",
    initials: "SA",
    section: "Administration",
    supportHref: "/admin/support",
  },
  organization_admin: {
    label: "Organization Admin",
    description: "Organization Management",
    initials: "OA",
    section: "Organization",
    supportHref: "/organization/support",
  },
  team_lead: {
    label: "Team Lead",
    description: "Team Management",
    initials: "TL",
    section: "Workspace",
    supportHref: "/team/support",
  },
  member: {
    label: "Member",
    description: "Task Workspace",
    initials: "ME",
    section: "Workspace",
    supportHref: "/member/support",
  },
};

export const MEMBER_ROLE_LABELS: Record<MemberRole, { label: string; color: string }> = {
  "Organization Admin": { label: "Organization Admin", color: "bg-success/10 text-success" },
  "Team Lead": { label: "Team Lead", color: "bg-warning/10 text-warning" },
  "Member": { label: "Member", color: "bg-primary/10 text-primary" },
};

export function memberRoleToUserRole(role: MemberRole): UserRole {
  switch (role) {
    case "Organization Admin":
      return "organization_admin";
    case "Team Lead":
      return "team_lead";
    case "Member":
      return "member";
  }
}

export function userRoleToMemberRole(role: UserRole): MemberRole {
  switch (role) {
    case "organization_admin":
      return "Organization Admin";
    case "team_lead":
      return "Team Lead";
    case "member":
      return "Member";
  }
}

export type UserRole =
  | "super_admin"
  | "organization_admin"
  | "team_lead"
  | "member";

export type MemberRole = "Super Admin" | "Organization Admin" | "Team Lead" | "Member";

export type UserStatus = "Active" | "Inactive" | "Pending";

export const ROLE_LABELS: Record<
  UserRole,
  { label: string; description: string; initials: string; section: string; supportHref: string }
> = {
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
  "Super Admin": { label: "Super Admin", color: "bg-destructive/10 text-destructive" },
  "Organization Admin": { label: "Organization Admin", color: "bg-success/10 text-success" },
  "Team Lead": { label: "Team Lead", color: "bg-warning/10 text-warning" },
  "Member": { label: "Member", color: "bg-primary/10 text-primary" },
};

export function memberRoleToUserRole(role: MemberRole): UserRole {
  switch (role) {
    case "Super Admin":
      return "super_admin";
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
    case "super_admin":
      return "Super Admin";
    case "organization_admin":
      return "Organization Admin";
    case "team_lead":
      return "Team Lead";
    case "member":
      return "Member";
  }
}

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  super_admin: 4,
  organization_admin: 3,
  team_lead: 2,
  member: 1,
};

export function canManageRole(managerRole: UserRole, targetRole: UserRole): boolean {
  return ROLE_HIERARCHY[managerRole] > ROLE_HIERARCHY[targetRole];
}

export function getDashboardForRole(role: UserRole): string {
  switch (role) {
    case "super_admin":
      return "/admin";
    case "organization_admin":
      return "/organization";
    case "team_lead":
      return "/team";
    case "member":
      return "/member";
  }
}

export const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/register",
  "/accept-invitation",
  "/forgot-password",
  "/reset-password",
  "/set-password",
];

export const ROUTE_GROUPS: Record<string, { role: UserRole; path: string }> = {
  "/admin": { role: "super_admin", path: "/admin" },
  "/organization": { role: "organization_admin", path: "/organization" },
  "/team": { role: "team_lead", path: "/team" },
  "/member": { role: "member", path: "/member" },
};

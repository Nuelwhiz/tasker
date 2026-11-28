import type { UserRole } from "@/lib/types/roles";
import type { MemberRole } from "@/lib/types/roles";

const AUTH_STORAGE_KEY = "tasker-current-user";

export type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: MemberRole;
  organizationId: number;
  organization: string;
  teamId: number | null;
};

export function getCurrentUser(): CurrentUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) {
      return null;
    }
    return JSON.parse(stored) as CurrentUser;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: CurrentUser) {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function clearCurrentUser() {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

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

export const ROLE_ROUTE_MAP: Record<UserRole, string> = {
  super_admin: "/admin",
  organization_admin: "/organization",
  team_lead: "/team",
  member: "/member",
};

export const ROUTE_ROLE_ACCESS: Record<string, UserRole[]> = {
  // Super admin routes
  "/admin": ["super_admin"],
  "/admin/organizations": ["super_admin"],
  "/admin/users": ["super_admin"],
  "/admin/settings": ["super_admin"],

  // Organization admin routes
  "/organization": ["organization_admin"],
  "/organization/members": ["organization_admin"],
  "/organization/teams": ["organization_admin"],
  "/organization/meetings": ["organization_admin"],
  "/organization/settings": ["organization_admin"],

  // Team lead routes
  "/team": ["team_lead"],
  "/team/members": ["team_lead"],
  "/team/settings": ["team_lead"],

  // Member routes
  "/member": ["member"],
  "/member/tasks": ["member"],
  "/member/settings": ["member"],
};

export function hasRouteAccess(
  pathname: string,
  userRole: UserRole | null
): boolean {
  if (!userRole) {
    return false;
  }

  const exactMatch = ROUTE_ROLE_ACCESS[pathname];
  if (exactMatch) {
    return exactMatch.includes(userRole);
  }

  for (const [route, allowedRoles] of Object.entries(ROUTE_ROLE_ACCESS)) {
    if (pathname.startsWith(route) && allowedRoles.includes(userRole)) {
      return true;
    }
  }

  return true;
}

export function getDashboardForRole(role: UserRole): string {
  return ROLE_ROUTE_MAP[role] ?? "/";
}

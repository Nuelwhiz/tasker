import type { UserRole } from "@/lib/types/roles";
import type { MemberRole } from "@/lib/types/roles";

const AUTH_STORAGE_KEY = "eltask-current-user";

export type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  memberRole: MemberRole;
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

export function setAuthCookie(user: CurrentUser) {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `eltask-user=${JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    memberRole: user.memberRole,
    organizationId: user.organizationId,
    organization: user.organization,
    teamId: user.teamId,
  })}; path=/; max-age=86400`;
}

export function clearAuthCookie() {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `eltask-user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}

export function memberRoleToUserRole(role: MemberRole): UserRole {
  switch (role) {
    case "Organization Admin":
      return "organization_admin";
    case "Team Lead":
      return "team_lead";
    case "Member":
      return "member";
    case "Super Admin":
      return "super_admin";
  }
  return "member";
}

export function userRoleToMemberRole(role: UserRole): MemberRole {
  switch (role) {
    case "organization_admin":
      return "Organization Admin";
    case "team_lead":
      return "Team Lead";
    case "member":
      return "Member";
    case "super_admin":
      return "Super Admin";
  }
  return "Member";
}

export const ROLE_ROUTE_MAP: Record<UserRole, string> = {
  super_admin: "/admin",
  organization_admin: "/organization",
  team_lead: "/team",
  member: "/member",
};

export const ROUTE_ROLE_ACCESS: Record<string, UserRole[]> = {
  "/admin": ["super_admin"],
  "/admin/organizations": ["super_admin"],
  "/admin/users": ["super_admin"],
  "/admin/settings": ["super_admin"],

  "/organization": ["organization_admin"],
  "/organization/members": ["organization_admin"],
  "/organization/teams": ["organization_admin"],
  "/organization/meetings": ["organization_admin"],
  "/organization/settings": ["organization_admin"],

  "/team": ["team_lead"],
  "/team/members": ["team_lead"],
  "/team/settings": ["team_lead"],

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

  if (userRole === "super_admin") {
    return true;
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

  return false;
}

export function getDashboardForRole(role: UserRole): string {
  return ROLE_ROUTE_MAP[role] ?? "/";
}

export function getOrganizationScope(user: CurrentUser | null): number | null {
  if (!user) {
    return null;
  }
  return user.organizationId;
}

export function getTeamScope(user: CurrentUser | null): number | null {
  if (!user) {
    return null;
  }
  return user.teamId;
}

export function isSuperAdmin(role: UserRole | null): boolean {
  return role === "super_admin";
}

export function isOrganizationAdmin(role: UserRole | null): boolean {
  return role === "organization_admin";
}

export function isTeamLead(role: UserRole | null): boolean {
  return role === "team_lead";
}

export function isMember(role: UserRole | null): boolean {
  return role === "member";
}

export type { User } from "@/lib/mock-data/users";
import {
  users as initialUsers,
  type User,
} from "@/lib/mock-data/users";
import type { MemberRole, UserStatus } from "@/lib/types/roles";
import { setCurrentUser, setAuthCookie, clearCurrentUser } from "@/lib/auth";

const STORAGE_KEY = "eltask-users";

function getStoredUsers(): User[] {
  if (typeof window === "undefined") {
    return initialUsers;
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  }

  try {
    return JSON.parse(stored) as User[];
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  }
}

function saveUsers(updatedUsers: User[]) {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
}

export function getUsers(): User[] {
  return getStoredUsers();
}

export function getUsersByOrganization(
  organizationId: number
): User[] {
  return getStoredUsers().filter(
    (user) => user.organizationId === organizationId
  );
}

export function getOrganizationAdmins(
  organizationId: number
): User[] {
  return getStoredUsers().filter(
    (user) =>
      user.organizationId === organizationId &&
      user.role === "Organization Admin"
  );
}

export function getTeamLeads(
  organizationId: number
): User[] {
  return getStoredUsers().filter(
    (user) =>
      user.organizationId === organizationId &&
      user.role === "Team Lead"
  );
}

export function getMembers(
  organizationId: number
): User[] {
  return getStoredUsers().filter(
    (user) =>
      user.organizationId === organizationId &&
      user.role === "Member"
  );
}

export function getUser(
  userId: number,
  organizationId: number
): User | null {
  return (
    getStoredUsers().find(
      (user) => user.id === userId && user.organizationId === organizationId
    ) ?? null
  );
}

export function getTeamMembers(
  organizationId: number,
  teamId: number
): User[] {
  return getStoredUsers().filter(
    (user) =>
      user.organizationId === organizationId &&
      user.teamId === teamId
  );
}

export function getAvailableTeamMembers(
  organizationId: number,
  _teamId: number
): User[] {
  return getStoredUsers().filter(
    (user) =>
      user.organizationId === organizationId &&
      user.teamId === null &&
      user.role !== "Organization Admin"
  );
}

export function inviteUser(data: {
  name: string;
  email: string;
  role: MemberRole;
  organization: string;
  organizationId: number;
  teamId?: number | null;
}): User {
  const currentUsers = getStoredUsers();

  const newUser: User = {
    id:
      currentUsers.length > 0
        ? Math.max(...currentUsers.map((user) => user.id)) + 1
        : 1,

    name: data.name,
    email: data.email,
    role: data.role,
    status: "Pending" as UserStatus,
    joinedAt: "Pending",
    organization: data.organization,
    organizationId: data.organizationId,
    teamId: data.teamId ?? null,
  };

  saveUsers([...currentUsers, newUser]);

  return newUser;
}

export function getUserById(userId: number): User | null {
  return (
    getStoredUsers().find((user) => user.id === userId) ?? null
  );
}

export function getUserByIdAndOrganization(
  userId: number,
  organizationId: number
): User | null {
  return (
    getStoredUsers().find(
      (user) => user.id === userId && user.organizationId === organizationId
    ) ?? null
  );
}

export function createUser(data: Omit<User, "id">): User {
  const currentUsers = getStoredUsers();

  const newUser: User = {
    ...data,
    id: Date.now(),
  };

  const updatedUsers = [...currentUsers, newUser];
  saveUsers(updatedUsers);

  return newUser;
}

export function createOrganizationAdmin(data: {
  name: string;
  email: string;
  organization: string;
  organizationId: number;
}): User {
  const currentUsers = getStoredUsers();

  const newUser: User = {
    id: Date.now(),
    name: data.name,
    email: data.email,
    role: "Organization Admin",
    status: "Active",
    joinedAt: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    organization: data.organization,
    organizationId: data.organizationId,
    teamId: null,
  };

  const updatedUsers = [...currentUsers, newUser];
  saveUsers(updatedUsers);

  return newUser;
}

export function updateUser(
  userId: number,
  organizationId: number,
  data: Partial<Omit<User, "id" | "organizationId">>
): User | null {
  const currentUsers = getStoredUsers();

  const userIndex = currentUsers.findIndex(
    (user) =>
      user.id === userId && user.organizationId === organizationId
  );

  if (userIndex === -1) {
    return null;
  }

  const updatedUser: User = {
    ...currentUsers[userIndex],
    ...data,
  };

  const updatedUsers = [...currentUsers];
  updatedUsers[userIndex] = updatedUser;

  saveUsers(updatedUsers);

  return updatedUser;
}

export function updateUserStatus(
  id: number,
  status: UserStatus
) {
  const currentUsers = getStoredUsers();

  const updatedUsers = currentUsers.map((user) =>
    user.id === id ? { ...user, status } : user
  );

  saveUsers(updatedUsers);
}

export function deleteUser(id: number) {
  const currentUsers = getStoredUsers();

  const updatedUsers = currentUsers.filter(
    (user) => user.id !== id
  );

  saveUsers(updatedUsers);
}

export function assignUserToTeam(
  userId: number,
  organizationId: number,
  teamId: number
): User | null {
  const currentUsers = getStoredUsers();

  const userIndex = currentUsers.findIndex(
    (user) =>
      user.id === userId && user.organizationId === organizationId
  );

  if (userIndex === -1) {
    return null;
  }

  const updatedUser: User = {
    ...currentUsers[userIndex],
    teamId,
  };

  const updatedUsers = [...currentUsers];
  updatedUsers[userIndex] = updatedUser;

  saveUsers(updatedUsers);

  return updatedUser;
}

export function removeUserFromTeam(
  userId: number,
  organizationId: number
): User | null {
  const currentUsers = getStoredUsers();

  const userIndex = currentUsers.findIndex(
    (user) =>
      user.id === userId && user.organizationId === organizationId
  );

  if (userIndex === -1) {
    return null;
  }

  const updatedUser: User = {
    ...currentUsers[userIndex],
    teamId: null,
  };

  const updatedUsers = [...currentUsers];
  updatedUsers[userIndex] = updatedUser;

  saveUsers(updatedUsers);

  return updatedUser;
}

export async function authenticateUser(
  email: string,
  _password: string
): Promise<{ user: User; redirectTo: string } | null> {
  const currentUsers = getStoredUsers();
  const user = currentUsers.find((u) => u.email === email.toLowerCase());

  if (!user) {
    return null;
  }

  setCurrentUser({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role === "Super Admin" ? "super_admin" : user.role === "Organization Admin" ? "organization_admin" : user.role === "Team Lead" ? "team_lead" : "member",
    memberRole: user.role,
    organizationId: user.organizationId,
    organization: user.organization,
    teamId: user.teamId,
  });

  setAuthCookie({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role === "Super Admin" ? "super_admin" : user.role === "Organization Admin" ? "organization_admin" : user.role === "Team Lead" ? "team_lead" : "member",
    memberRole: user.role,
    organizationId: user.organizationId,
    organization: user.organization,
    teamId: user.teamId,
  });

  const redirectTo =
    user.role === "Super Admin"
      ? "/admin"
      : user.role === "Organization Admin"
        ? "/organization"
        : user.role === "Team Lead"
          ? "/team"
          : "/member";

  return { user, redirectTo };
}

export function logout() {
  clearCurrentUser();
  if (typeof document !== "undefined") {
    document.cookie = `eltask-user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  }
}

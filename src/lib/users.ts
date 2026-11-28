import {
  users as initialUsers,
  type User,
} from "@/lib/mock-data/users";
import type { MemberRole, UserStatus } from "@/lib/types/roles";

const STORAGE_KEY = "tasker-users";

export function getUsers(): User[] {
  if (typeof window === "undefined") {
    return initialUsers;
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialUsers)
    );

    return initialUsers;
  }

  try {
    return JSON.parse(stored) as User[];
  } catch {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialUsers)
    );

    return initialUsers;
  }
}

export function saveUsers(users: User[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(users)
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
  const currentUsers = getUsers();

  const newUser: User = {
    id:
      currentUsers.length > 0
        ? Math.max(
            ...currentUsers.map((user) => user.id)
          ) + 1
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

export function updateUserStatus(
  id: number,
  status: UserStatus
) {
  const currentUsers = getUsers();

  const updatedUsers = currentUsers.map((user) =>
    user.id === id
      ? {
          ...user,
          status,
        }
      : user
  );

  saveUsers(updatedUsers);
}

export function deleteUser(id: number) {
  const currentUsers = getUsers();

  const updatedUsers = currentUsers.filter(
    (user) => user.id !== id
  );

  saveUsers(updatedUsers);
}

export function getUsersByOrganization(
  organizationId: number
): User[] {
  return getUsers().filter(
    (user) => user.organizationId === organizationId
  );
}

export function getUserByIdAndOrganization(
  userId: number,
  organizationId: number
): User | null {
  return (
    getUsers().find(
      (user) => user.id === userId && user.organizationId === organizationId
    ) ?? null
  );
}

export function updateUser(
  userId: number,
  organizationId: number,
  data: Partial<Omit<User, "id" | "organizationId">>
): User | null {
  const currentUsers = getUsers();

  const userIndex = currentUsers.findIndex(
    (user) =>
      user.id === userId &&
      user.organizationId === organizationId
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

export function createUser(data: Omit<User, "id">): User {
  const currentUsers = getUsers();

  const newUser: User = {
    ...data,
    id: Date.now(),
  };

  const updatedUsers = [...currentUsers, newUser];

  saveUsers(updatedUsers);

  return newUser;
}

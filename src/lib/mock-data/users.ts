import type { MemberRole, UserStatus } from "@/lib/types/roles";

export type User = {
  id: number;
  name: string;
  email: string;
  role: MemberRole;
  status: UserStatus;
  joinedAt: string;
  organization: string;
  organizationId: number;
  teamId: number | null;
};

export const users: User[] = [
  {
    id: 0,
    name: "Super Admin",
    email: "super.admin@eltask.com",
    role: "Super Admin",
    status: "Active",
    joinedAt: "Jan 1, 2026",
    organization: "Eltask Platform",
    organizationId: 0,
    teamId: null,
  },
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@acmetech.com",
    role: "Organization Admin",
    status: "Active",
    joinedAt: "Sep 4, 2026",
    organization: "Acme Technologies",
    organizationId: 1,
    teamId: null,
  },
  {
    id: 2,
    name: "Sarah Williams",
    email: "sarah.williams@acmetech.com",
    role: "Team Lead",
    status: "Active",
    joinedAt: "Sep 5, 2026",
    organization: "Acme Technologies",
    organizationId: 1,
    teamId: 1,
  },
  {
    id: 3,
    name: "Michael James",
    email: "michael.james@acmetech.com",
    role: "Member",
    status: "Active",
    joinedAt: "Sep 6, 2026",
    organization: "Acme Technologies",
    organizationId: 1,
    teamId: 1,
  },
  {
    id: 4,
    name: "David Okafor",
    email: "david.okafor@acmetech.com",
    role: "Member",
    status: "Inactive",
    joinedAt: "Sep 6, 2026",
    organization: "Acme Technologies",
    organizationId: 1,
    teamId: 2,
  },
  {
    id: 5,
    name: "Grace Johnson",
    email: "grace.johnson@acmetech.com",
    role: "Team Lead",
    status: "Active",
    joinedAt: "Sep 7, 2026",
    organization: "Acme Technologies",
    organizationId: 1,
    teamId: 2,
  },
];
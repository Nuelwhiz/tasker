"use client";

import Link from "next/link";
import { Search, UserPlus, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import AdminLayout from "@/components/layout/admin-layout";
import { getUsersByOrganization as getUsers } from "@/lib/services/user-service";
import { getCurrentUser } from "@/lib/auth";
import type { User } from "@/lib/mock-data/users";

export default function OrganizationMembersPage() {
  const currentUser = getCurrentUser();
  const organizationId = currentUser?.organizationId ?? 1;

  const [search, setSearch] = useState("");

  const [organizationUsers, setOrganizationUsers] = useState<User[]>([]);

  useEffect(() => {
    async function loadUsers() {
      try {
        const users = await getUsers(organizationId);

        setOrganizationUsers(users);
      } catch (error) {
        console.error("Failed to load organization members:", error);
      }
    }

    loadUsers();
  }, [organizationId]);

  const filteredUsers = useMemo(() => {
    return organizationUsers.filter((user) => {
      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm);

      return matchesSearch;
    });
  }, [organizationUsers, search]);

  const totalMembers = organizationUsers.length;
  const activeMembers = organizationUsers.filter(
    (user) => user.status === "Active"
  ).length;
  const admins = organizationUsers.filter(
    (user) => user.role === "Organization Admin"
  ).length;
  const teamLeads = organizationUsers.filter(
    (user) => user.role === "Team Lead"
  ).length;

  return (
    <AdminLayout
      title="Organization Members"
      subtitle="Manage your organization&apos;s members"
      role="organization_admin"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Organization</span>

              <span className="text-foreground">
                Members
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-bold">
              All Members
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage members across your organization.
            </p>
          </div>

          <Link
            href="/organization/members/invite"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <UserPlus className="h-4 w-4" />
            Invite Member
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <StatCard
            title="Total Members"
            value={totalMembers.toString()}
            icon={Users}
          />

          <StatCard
            title="Active"
            value={activeMembers.toString()}
            icon={Users}
          />

          <StatCard
            title="Organization Admins"
            value={admins.toString()}
            icon={Users}
          />

          <StatCard
            title="Team Leads"
            value={teamLeads.toString()}
            icon={Users}
          />
        </div>

        <div className="rounded-2xl border border-border bg-card">
          <div className="border-b border-border p-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                placeholder="Search members..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Team</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => {
                  const statusStyles =
                    user.status === "Active"
                      ? "bg-success/10 text-success"
                      : user.status === "Pending"
                        ? "bg-warning/10 text-warning"
                        : "bg-muted text-muted-foreground";

                  const team = user.teamId
                    ? `Team #${user.teamId}`
                    : "Unassigned";

                  return (
                    <tr
                      key={user.id}
                      className="border-b border-border last:border-0 transition hover:bg-muted/40"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                            {user.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold">
                              {user.name}
                            </p>

                            <p className="text-sm text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm font-medium">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {team}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles}`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/organization/members/${user.id}`}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        >
                          View

                          <span className="text-xs">›</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-border md:hidden">
            {filteredUsers.map((user) => {
              const statusStyles =
                user.status === "Active"
                  ? "bg-success/10 text-success"
                  : user.status === "Pending"
                    ? "bg-warning/10 text-warning"
                    : "bg-muted text-muted-foreground";

              const team = user.teamId
                ? `Team #${user.teamId}`
                : "Unassigned";

              return (
                <Link
                  key={user.id}
                  href={`/organization/members/${user.id}`}
                  className="flex items-center justify-between gap-3 p-4 transition hover:bg-muted/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {user.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-semibold">
                          {user.name}
                        </p>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyles}`}
                        >
                          {user.status}
                        </span>
                      </div>

                      <p className="truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>

                      <p className="mt-1 text-xs text-primary">
                        {user.role}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {team}
                      </p>
                    </div>
                  </div>

                    <span className="text-xs">›</span>
                </Link>
              );
            })}

            {filteredUsers.length === 0 && (
              <div className="p-8 text-center">
                <p className="font-semibold">
                  No members found
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search.
                </p>
              </div>
            )}
          </div>

          {filteredUsers.length === 0 && (
            <div className="hidden p-10 text-center md:block">
              <p className="font-semibold">
                No members found
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search.
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <p className="text-2xl font-bold">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

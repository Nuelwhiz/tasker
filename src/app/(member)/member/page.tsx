"use client";

import {
  ChevronRight, FileText, Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  UserRound,
} from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getTeams } from "@/lib/services/team-service";
import { getUsersByOrganization as getUsers } from "@/lib/services/user-service";
import { getCurrentUser } from "@/lib/auth";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

export default function MemberDashboard() {
  const currentUser = getCurrentUser();
  const organizationId = currentUser?.organizationId ?? 1;
  const currentUserId = currentUser?.id ?? 0;

  const [user, setUser] = useState<User | null>(null);
  const [myTeam, setMyTeam] = useState<Team | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [organizationUsers, organizationTeams] = await Promise.all([
          getUsers(organizationId),
          getTeams(organizationId),
        ]);

        const currentUserData = organizationUsers.find(
          (u) => u.id === currentUserId
        );
        setUser(currentUserData ?? null);

        if (currentUserData?.teamId) {
          const team = organizationTeams.find(
            (t) => t.id === currentUserData.teamId
          );
          setMyTeam(team ?? null);
        }
      } catch (error) {
        console.error("Failed to load member dashboard:", error);
      }
    }

    loadData();
  }, [organizationId, currentUserId]);

  if (!currentUser) {
    return (
      <AdminLayout
        title="Member Dashboard"
        subtitle="Task Workspace"
      >
        <div className="flex min-h-100 flex-col items-center justify-center text-center">
          <UserRound className="h-12 w-12 text-muted-foreground/40" />

          <h2 className="mt-4 text-xl font-bold">
            Not authenticated
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please sign in to access your member dashboard.
          </p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Member Dashboard"
      subtitle={myTeam ? `Member of ${myTeam.name}` : "No team assigned"}
      role="member"
    >
      <div className="space-y-8">
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-primary">
                Workspace overview
              </p>

              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                {user?.name ?? currentUser.name}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                View your tasks, team information, and account settings.
              </p>
            </div>

            <Link
              href="/member/tasks"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <FileText className="h-4 w-4" />
              View Tasks
            </Link>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="Role"
            value={user?.role ?? currentUser.memberRole}
            description="Your organization role"
            icon={UserRound}
          />

          <DashboardCard
            title="Organization"
            value={user?.organization ?? currentUser.organization ?? "—"}
            description="Your organization"
            icon={CalendarDays}
          />

          <DashboardCard
            title="Team"
            value={myTeam?.name ?? "Unassigned"}
            description="Your assigned team"
            icon={Users}
          />

          <DashboardCard
            title="Status"
            value={user?.status ?? "Active"}
            description="Account status"
            icon={CheckCircle2}
          />
        </section>

        {myTeam ? (
          <section>
            <div className="mb-4">
              <h3 className="text-lg font-bold">
                Your team
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                View information about your assigned team.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {myTeam.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <div>
                  <p className="font-semibold">
                    {myTeam.name}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {myTeam.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm text-muted-foreground">
                  Team ID: #{myTeam.id}
                </span>

                <Link
                  href="/member/tasks"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View my tasks
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <UserRound className="mx-auto h-12 w-12 text-muted-foreground" />

            <h3 className="mt-4 font-medium">
              No team assigned
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              You have not been assigned to a team yet.
              Please contact your organization administrator.
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function DashboardCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Users,
  UserRound,
} from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getTeams } from "@/lib/services/team-service";
import { getUsersByOrganization as getUsers } from "@/lib/services/user-service";
import { getCurrentUser } from "@/lib/auth";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

export default function TeamLeadDashboard() {
  const currentUser = getCurrentUser();
  const organizationId = currentUser?.organizationId ?? 1;
  const currentUserId = currentUser?.id ?? 0;

  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [organizationTeams, organizationUsers] = await Promise.all([
          getTeams(organizationId),
          getUsers(organizationId),
        ]);

        const myTeamData = organizationTeams.find(
          (team) => team.teamLeadId === currentUserId
        );
        setMyTeam(myTeamData ?? null);

        if (myTeamData) {
          const members = organizationUsers.filter(
            (user) => user.teamId === myTeamData.id
          );
          setTeamMembers(members);
        }
      } catch (error) {
        console.error("Failed to load team lead dashboard:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [organizationId, currentUserId]);

  const activeMembers = teamMembers.filter(
    (member) => member.status === "Active"
  ).length;

  const pendingMembers = teamMembers.filter(
    (member) => member.status === "Pending"
  ).length;

  if (!currentUser) {
    return (
      <AdminLayout
        title="Team Dashboard"
        subtitle="Team Management"
      >
        <div className="flex min-h-100 flex-col items-center justify-center text-center">
          <Users className="h-12 w-12 text-muted-foreground/40" />

          <h2 className="mt-4 text-xl font-bold">
            Not authenticated
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please sign in to access your team dashboard.
          </p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Team Dashboard"
      subtitle={myTeam ? `Managing ${myTeam.name}` : "No team assigned"}
      role="team_lead"
    >
      <div className="space-y-8">
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-primary">
                Team overview
              </p>

              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                {myTeam?.name ?? "No Team Assigned"}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Manage your team members, track progress, and
                coordinate work from one place.
              </p>
            </div>

            {myTeam && (
              <Link
                href="/team/members"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Users className="h-4 w-4" />
                Manage Members
              </Link>
            )}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="Total Members"
            value={isLoading ? "—" : teamMembers.length.toString()}
            description="Members in your team"
            icon={Users}
          />

          <DashboardCard
            title="Active Members"
            value={isLoading ? "—" : activeMembers.toString()}
            description="Currently active members"
            icon={CheckCircle2}
          />

          <DashboardCard
            title="Pending Members"
            value={isLoading ? "—" : pendingMembers.toString()}
            description="Awaiting activation"
            icon={Clock3}
          />

          <DashboardCard
            title="Organization"
            value={currentUser.organization ?? "—"}
            description="Your organization"
            icon={CalendarDays}
          />
        </section>

        {myTeam ? (
          <section>
            <div className="mb-4">
              <h3 className="text-lg font-bold">
                Team members
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                View and manage your team members.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {teamMembers.length > 0 ? (
                teamMembers.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))
              ) : (
                <div className="col-span-full rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                  <Users className="mx-auto h-8 w-8 text-muted-foreground" />

                  <h3 className="mt-3 font-medium">
                    No team members
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    No members are currently assigned to your team.
                  </p>
                </div>
              )}
            </div>
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <UserRound className="mx-auto h-12 w-12 text-muted-foreground" />

            <h3 className="mt-4 font-medium">
              No team assigned
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              You have not been assigned as a team lead yet.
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

function MemberCard({ member }: { member: User }) {
  const statusStyles =
    member.status === "Active"
      ? "bg-success/10 text-success"
      : member.status === "Pending"
        ? "bg-warning/10 text-warning"
        : "bg-muted text-muted-foreground";

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {member.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="font-semibold truncate">
              {member.name}
            </p>

            <p className="mt-1 text-xs text-muted-foreground truncate">
              {member.email}
            </p>

            <span
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyles}`}
            >
              {member.status}
            </span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm font-semibold text-muted-foreground">
            {member.role}
          </p>
        </div>
      </div>
    </div>
  );
}

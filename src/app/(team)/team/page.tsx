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
import { getUsers } from "@/lib/services/user-service";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

const CURRENT_USER_ID = 2;
const ORGANIZATION_ID = 1;

export default function TeamLeadDashboard() {
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [organizationTeams, organizationUsers] = await Promise.all([
          getTeams(ORGANIZATION_ID),
          getUsers(ORGANIZATION_ID),
        ]);

        const myTeamData = organizationTeams.find(
          (team) => team.teamLeadId === CURRENT_USER_ID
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
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const activeMembers = teamMembers.filter(
    (member) => member.status === "Active"
  ).length;

  const pendingMembers = teamMembers.filter(
    (member) => member.status === "Pending"
  ).length;

  if (loading) {
    return (
      <AdminLayout
        title="My Team"
        subtitle="Team Lead Dashboard"
        role="team_lead"
      >
        <div className="space-y-6">
          <div className="h-5 w-28 animate-pulse rounded bg-muted" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl border border-border bg-card" />
            ))}
          </div>
          <div className="h-96 animate-pulse rounded-xl border border-border bg-card" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="My Team"
      subtitle={myTeam ? `${myTeam.name} · Team Lead` : "No team assigned"}
      role="team_lead"
    >
      <div className="space-y-8">
        {!myTeam ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <UserRound className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-semibold">No team assigned</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              You are not currently assigned as a team lead for any team.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-primary">
                  Team Overview
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  {myTeam.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                  {myTeam.description}
                </p>
              </div>
              <Link
                href={`/organization/teams/${myTeam.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Users className="h-4 w-4" />
                View Team
              </Link>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                icon={Users}
                label="Total Members"
                value={teamMembers.length.toString()}
              />
              <StatCard
                icon={CheckCircle2}
                label="Active"
                value={activeMembers.toString()}
              />
              <StatCard
                icon={Clock3}
                label="Pending"
                value={pendingMembers.toString()}
              />
              <StatCard
                icon={CalendarDays}
                label="Created"
                value={myTeam.createdAt}
              />
            </div>

            {/* Team Members */}
            <section className="rounded-xl border border-border bg-card">
              <div className="border-b border-border p-5 sm:p-6">
                <h3 className="font-semibold">Team Members</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Members currently assigned to {myTeam.name}.
                </p>
              </div>
              {teamMembers.length === 0 ? (
                <div className="p-10 text-center">
                  <Users className="mx-auto h-10 w-10 text-muted-foreground" />
                  <h3 className="mt-3 font-semibold">No members yet</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    No members are assigned to this team.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {getInitials(member.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold">
                            {member.name}
                          </p>
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            {member.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            member.status === "Active"
                              ? "bg-success/10 text-success"
                              : member.status === "Pending"
                                ? "bg-warning/10 text-warning"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {member.status}
                        </span>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                            member.role === "Team Lead"
                              ? "bg-warning/10 text-warning"
                              : member.role === "Organization Admin"
                                ? "bg-success/10 text-success"
                                : "bg-primary/10 text-primary"
                          }`}
                        >
                          {member.role}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

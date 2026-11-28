"use client";

import { ChevronRight, Clock3, FileText, Users } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  UserRound,
} from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getTeams } from "@/lib/services/team-service";
import { getUsers } from "@/lib/services/user-service";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

const CURRENT_USER_ID = 3;
const ORGANIZATION_ID = 1;

export default function MemberDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [, setTeams] = useState<Team[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [organizationUsers, organizationTeams] = await Promise.all([
          getUsers(ORGANIZATION_ID),
          getTeams(ORGANIZATION_ID),
        ]);

        const currentUser = organizationUsers.find(
          (u) => u.id === CURRENT_USER_ID
        );
        setUser(currentUser ?? null);

        setTeams(organizationTeams);

        if (currentUser?.teamId) {
          const team = organizationTeams.find(
            (t) => t.id === currentUser.teamId
          );
          setMyTeam(team ?? null);
        }
      } catch (error) {
        console.error("Failed to load member dashboard:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <AdminLayout
        title="Dashboard"
        subtitle="Member Dashboard"
        role="member"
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
      title="Dashboard"
      subtitle={user ? `${user.organization} · Member` : "Member Dashboard"}
      role="member"
    >
      <div className="space-y-8">
        {!user ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <UserRound className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-semibold">Account not found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Unable to load your account information.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-primary">
                  Welcome back
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  {user.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                  {myTeam ? `You are part of the ${myTeam.name} team.` : "You are not currently assigned to a team."}
                </p>
              </div>
              {myTeam && (
                <Link
                  href={`/organization/teams/${myTeam.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <Users className="h-4 w-4" />
                  View Team
                </Link>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                icon={UserRound}
                label="Role"
                value={user.role}
              />
              <StatCard
                icon={Users}
                label="Team"
                value={myTeam?.name ?? "Not assigned"}
              />
              <StatCard
                icon={CalendarDays}
                label="Joined"
                value={user.joinedAt}
              />
              <StatCard
                icon={CheckCircle2}
                label="Status"
                value={user.status}
              />
            </div>

            <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Quick Actions</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Access your most used features.
                  </p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <QuickAction
                  href="/member/tasks"
                  icon={Clock3}
                  label="My Tasks"
                  description="View your assigned tasks"
                />
                <QuickAction
                  href="/organization/meetings"
                  icon={CalendarDays}
                  label="Meetings"
                  description="View upcoming meetings"
                />
                {myTeam && (
                  <QuickAction
                    href={`/organization/teams/${myTeam.id}`}
                    icon={Users}
                    label="My Team"
                    description="View team details"
                  />
                )}
                <QuickAction
                  href="/member/settings"
                  icon={FileText}
                  label="Settings"
                  description="Manage account settings"
                />
              </div>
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

function QuickAction({
  href,
  icon: Icon,
  label,
  description,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
      </div>
      <h4 className="mt-5 font-semibold">{label}</h4>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </Link>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, UserMinus, UserPlus, Users } from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getTeams } from "@/lib/services/team-service";
import {
  assignUserToTeam,
  getAvailableTeamMembers,
  getTeamMembers,
  getUsers,
  removeUserFromTeam,
} from "@/lib/services/user-service";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

const CURRENT_USER_ID = 2;
const ORGANIZATION_ID = 1;

export default function TeamLeadMembers() {
  const [, setTeams] = useState<Team[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [availableMembers, setAvailableMembers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [showAddMember, setShowAddMember] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [organizationTeams] = await Promise.all([
          getTeams(ORGANIZATION_ID),
          getUsers(ORGANIZATION_ID),
        ]);

        setTeams(organizationTeams);

        const myTeamData = organizationTeams.find(
          (team) => team.teamLeadId === CURRENT_USER_ID
        );
        setMyTeam(myTeamData ?? null);

        if (myTeamData) {
          const [members, available] = await Promise.all([
            getTeamMembers(ORGANIZATION_ID, myTeamData.id),
            getAvailableTeamMembers(ORGANIZATION_ID, myTeamData.id),
          ]);
          setTeamMembers(members);
          setAvailableMembers(available);
        }
      } catch (error) {
        console.error("Failed to load team members:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const refreshMembers = async () => {
    if (!myTeam) return;
    const [members, available] = await Promise.all([
      getTeamMembers(ORGANIZATION_ID, myTeam.id),
      getAvailableTeamMembers(ORGANIZATION_ID, myTeam.id),
    ]);
    setTeamMembers(members);
    setAvailableMembers(available);
  };

  const handleAddMember = async (userId: number) => {
    if (!myTeam) return;
    try {
      setActionLoading(userId);
      const updatedUser = await assignUserToTeam(
        userId,
        ORGANIZATION_ID,
        myTeam.id
      );
      if (!updatedUser) return;
      await refreshMembers();
    } catch (error) {
      console.error("Failed to add member:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRemoveMember = async (userId: number) => {
    try {
      setActionLoading(userId);
      const updatedUser = await removeUserFromTeam(userId, ORGANIZATION_ID);
      if (!updatedUser) return;
      await refreshMembers();
    } catch (error) {
      console.error("Failed to remove member:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredAvailableMembers = availableMembers.filter((user) => {
    const searchTerm = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  });

  if (loading) {
    return (
      <AdminLayout title="My Team Members" subtitle="Team Management" role="team_lead">
        <div className="space-y-6">
          <div className="h-24 animate-pulse rounded-xl bg-muted" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-32 animate-pulse rounded-xl bg-muted" />
            <div className="h-32 animate-pulse rounded-xl bg-muted" />
          </div>
          <div className="h-96 animate-pulse rounded-xl bg-muted" />
        </div>
      </AdminLayout>
    );
  }

  if (!myTeam) {
    return (
      <AdminLayout title="My Team Members" subtitle="Team Management" role="team_lead">
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-bold">No team assigned</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            You are not currently assigned as a team lead for any team.
          </p>
          <Link
            href="/team"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Back to Dashboard
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="My Team Members"
      subtitle={`${myTeam.name} · Team Management`}
      role="team_lead"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/team"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              ← Back to Dashboard
            </Link>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Team Members
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Manage members assigned to {myTeam.name}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddMember((value) => !value)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <UserPlus className="h-4 w-4" />
            {showAddMember ? "Close" : "Add Member"}
          </button>
        </div>

        {showAddMember && (
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Add Member
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select an organization member to assign to this team.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search members..."
                  className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
            </div>
            <div className="mt-5 divide-y divide-border rounded-lg border border-border">
              {filteredAvailableMembers.length > 0 ? (
                filteredAvailableMembers.map((user) => (
                  <div
                    key={user.id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={actionLoading === user.id}
                      onClick={() => handleAddMember(user.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <UserPlus className="h-4 w-4" />
                      {actionLoading === user.id ? "Adding..." : "Add"}
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <Users className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-3 text-sm font-medium text-foreground">
                    No available members
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    No organization members match your search.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-border p-5">
            <h2 className="text-base font-semibold text-foreground">
              Current Members
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              People currently assigned to the {myTeam.name} team.
            </p>
          </div>
          {teamMembers.length > 0 ? (
            <div className="divide-y divide-border">
              {teamMembers.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {getInitials(user.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {user.name}
                        </p>
                        {user.id === myTeam.teamLeadId && (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            Team Lead
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-success/10 text-success"
                          : user.status === "Pending"
                            ? "bg-warning/10 text-warning"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.status}
                    </span>
                    {user.id !== myTeam.teamLeadId && (
                      <button
                        type="button"
                        disabled={actionLoading === user.id}
                        onClick={() => handleRemoveMember(user.id)}
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-destructive transition hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <UserMinus className="h-4 w-4" />
                        <span className="hidden sm:inline">
                          {actionLoading === user.id ? "Removing..." : "Remove"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center">
              <Users className="mx-auto h-10 w-10 text-muted-foreground" />
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                No members yet
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add members to start building this team.
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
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

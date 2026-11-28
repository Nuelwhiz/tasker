"use client";

import { useEffect, useState } from "react";
import { Search, UserMinus, UserPlus, Users } from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getTeams } from "@/lib/services/team-service";
import {
  assignUserToTeam,
  getAvailableTeamMembers,
  getTeamMembers,
  removeUserFromTeam,
} from "@/lib/services/user-service";
import { getCurrentUser } from "@/lib/auth";
import type { Team } from "@/lib/mock-data/teams";
import type { User } from "@/lib/mock-data/users";

export default function TeamLeadMembers() {
  const currentUser = getCurrentUser();
  const organizationId = currentUser?.organizationId ?? 1;
  const currentUserId = currentUser?.id ?? 0;

  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [availableMembers, setAvailableMembers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [showAddMember, setShowAddMember] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const organizationTeams = await getTeams(organizationId);

        const myTeamData = organizationTeams.find(
          (team) => team.teamLeadId === currentUserId
        );
        setMyTeam(myTeamData ?? null);

        if (myTeamData) {
          const [members, available] = await Promise.all([
            getTeamMembers(organizationId, myTeamData.id),
            getAvailableTeamMembers(organizationId, myTeamData.id),
          ]);
          setTeamMembers(members);
          setAvailableMembers(available);
        }
      } catch (error) {
        console.error("Failed to load team members:", error);
      }
    }

    loadData();
  }, [organizationId, currentUserId]);

  const handleAssignMember = async (userId: number) => {
    if (!myTeam) return;

    setActionLoading(userId);

    try {
      await assignUserToTeam(userId, organizationId, myTeam.id);

      setTeamMembers((prev) => {
        const user = prev.find((u) => u.id === userId);
        if (user) {
          return prev.map((u) =>
            u.id === userId ? { ...u, teamId: myTeam.id } : u
          );
        }
        return prev;
      });

      setAvailableMembers((prev) =>
        prev.filter((u) => u.id !== userId)
      );
    } catch (error) {
      console.error("Failed to assign member:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRemoveMember = async (userId: number) => {
    setActionLoading(userId);

    try {
      await removeUserFromTeam(userId, organizationId);

      setTeamMembers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, teamId: null } : u
        )
      );

      setAvailableMembers((prev) => {
        const user = teamMembers.find((u) => u.id === userId);
        if (user) {
          return [...prev, user];
        }
        return prev;
      });
    } catch (error) {
      console.error("Failed to remove member:", error);
    } finally {
      setActionLoading(null);
    }
  };

  if (!currentUser) {
    return (
      <AdminLayout
        title="Team Members"
        subtitle="Member Management"
      >
        <div className="flex min-h-100 flex-col items-center justify-center text-center">
          <Users className="h-12 w-12 text-muted-foreground/40" />

          <h2 className="mt-4 text-xl font-bold">
            Not authenticated
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please sign in to manage your team members.
          </p>
        </div>
      </AdminLayout>
    );
  }

  if (!myTeam) {
    return (
      <AdminLayout
        title="Team Members"
        subtitle="Member Management"
      >
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <Users className="mx-auto h-12 w-12 text-muted-foreground" />

          <h3 className="mt-4 font-medium">
            No team assigned
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            You have not been assigned as a team lead yet.
            Please contact your organization administrator.
          </p>
        </div>
      </AdminLayout>
    );
  }

  const filteredAvailable = availableMembers.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase()) ||
    member.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Team Members"
      subtitle={`Managing members of ${myTeam.name}`}
      role="team_lead"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Team</span>

              <span className="text-foreground">
                Members
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-bold">
              {myTeam.name}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {teamMembers.length} members assigned to this team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowAddMember(true)}
              disabled={showAddMember}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" />
              Add Member
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card">
          <div className="border-b border-border p-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                placeholder="Search available members..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>

          <div className="divide-y divide-border p-4">
            {teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between gap-4 p-3 hover:bg-muted/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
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

                      <p className="text-sm text-muted-foreground truncate">
                        {member.email}
                      </p>

                      <p className="mt-1 text-xs text-primary">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveMember(member.id)}
                    disabled={actionLoading === member.id}
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading === member.id ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      <UserMinus className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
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
        </div>

        {showAddMember && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4">
              <h3 className="font-semibold">Add Member to Team</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Select a member from your organization to add to this team.
              </p>
            </div>

            <div className="space-y-3">
              {filteredAvailable.length > 0 ? (
                filteredAvailable.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between gap-4 p-3 hover:bg-muted/40 transition cursor-pointer"
                    onClick={() => handleAssignMember(member.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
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

                        <p className="text-sm text-muted-foreground truncate">
                          {member.email}
                        </p>

                        <p className="mt-1 text-xs text-primary">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <UserPlus className="h-4 w-4 text-primary" />
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    No available members found.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowAddMember(false)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Mail,
  Pencil,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getOrganization } from "@/lib/services/organization-service";
import { getTeams } from "@/lib/services/team-service";
import {
  deleteUser,
  getUser,
  getUsersByOrganization as getUsers,
} from "@/lib/services/user-service";
import { getCurrentUser } from "@/lib/auth";
import type { User } from "@/lib/mock-data/users";
import type { Team } from "@/lib/mock-data/teams";

export default function MemberDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const currentUser = getCurrentUser();
  const organizationId = currentUser?.organizationId ?? 1;

  const userId = Number(params.id);

  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] =
    useState<{ name: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMember() {
      try {
        setIsLoading(true);

        const member = getUser(userId, organizationId);
        const allUsers = await getUsers(organizationId);

        setUser(member);

        const orgUser = allUsers.find((u) => u.id === userId);
        setOrganization({
          name: orgUser?.organization ?? "Unknown",
        });
      } catch (error) {
        console.error("Failed to load member:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadMember();
  }, [userId, organizationId]);

  const handleDelete = async () => {
    if (!user) return;

    try {
      await deleteUser(user.id);

      router.push("/organization/members");
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout
        title="Member"
        subtitle="Member Details"
      >
        <div className="space-y-6">
          <div className="h-5 w-40 animate-pulse rounded bg-muted" />
          <div className="h-32 animate-pulse rounded-2xl bg-muted" />
        </div>
      </AdminLayout>
    );
  }

  if (!user) {
    return (
      <AdminLayout
        title="Member Not Found"
        subtitle="Member Details"
      >
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <Users className="mx-auto h-14 w-14 text-muted-foreground" />

          <h2 className="mt-4 text-xl font-bold">
            Member not found
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            The member you are looking for does not exist.
          </p>

          <Link
            href="/organization/members"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Members
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title={user.name}
      subtitle="Member Details"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link
            href="/organization/members"
            className="transition hover:text-foreground"
          >
            Members
          </Link>

          <span className="text-foreground">
            {user.name}
          </span>
        </div>

        <Link
          href="/organization/members"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Members
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              {user.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight">
                  {user.name}
                </h2>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    user.status === "Active"
                      ? "bg-success/10 text-success"
                      : user.status === "Pending"
                        ? "bg-warning/10 text-warning"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {user.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Member account details
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon={<Users className="h-5 w-5" />}
            label="User role"
            value={user.role}
          />

          <StatCard
            icon={
              user.status === "Active" ? (
                <ShieldCheck className="h-5 w-5" />
              ) : (
                <X className="h-5 w-5" />
              )
            }
            label="Account status"
            value={user.status}
          />

          <StatCard
            icon={<CalendarDays className="h-5 w-5" />}
            label="Organization"
            value={user.organization}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h3 className="font-semibold">User information</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Personal account details.
              </p>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-2">
              <InfoItem
                icon={<Mail className="h-4 w-4" />}
                label="Email address"
                value={user.email}
              />

              <InfoItem
                icon={<ShieldCheck className="h-4 w-4" />}
                label="Role"
                value={user.role}
              />
            </div>
          </section>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          className="rounded-lg bg-danger px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-danger/90"
        >
          <Trash2 className="h-4 w-4" />
          Delete Member
        </button>
      </div>
    </AdminLayout>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>

      <p className="text-sm text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 text-xl font-bold">
        {value}
      </p>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>

      <p className="wrap-break-word text-sm font-medium">
        {value}
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Settings } from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { ThemeToggle } from "@/components/theme-toggle";

export default function OrganizationSettings() {
  return (
    <AdminLayout
      title="Settings"
      subtitle="Organization Settings"
      role="organization_admin"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/organization"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              ← Back to Dashboard
            </Link>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Organization Settings
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Manage your organization's settings and preferences.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Settings className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">General</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Organization name, contact, and branding.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Organization name
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Acme Technologies
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Plan
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Professional
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Email notifications
                </p>
                <button
                  className="inline-flex items-center justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  Enabled
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-background">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Appearance
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Choose your preferred theme.
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

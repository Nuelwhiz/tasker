"use client";

import Link from "next/link";
import { CalendarDays, CheckCircle2, Clock3, FileText, Users } from "lucide-react";

import AdminLayout from "@/components/layout/admin-layout";
import { getCurrentUser } from "@/lib/auth";

const tasks = [
  {
    id: 1,
    title: "Complete project proposal",
    description: "Finish the Q4 project proposal and submit for review.",
    status: "Completed" as const,
    priority: "High" as const,
    dueDate: "Sep 7, 2026",
  },
  {
    id: 2,
    title: "Review team tasks",
    description: "Go through the frontend team's current tasks and blockers.",
    status: "In Progress" as const,
    priority: "Medium" as const,
    dueDate: "Sep 8, 2026",
  },
  {
    id: 3,
    title: "Update portfolio",
    description: "Add recent projects to the team portfolio.",
    status: "Todo" as const,
    priority: "Low" as const,
    dueDate: "Sep 10, 2026",
  },
];

export default function MemberTasks() {
  const currentUser = getCurrentUser();

  return (
    <AdminLayout
      title="My Tasks"
      subtitle={currentUser ? `Tasks for ${currentUser.name}` : "Task Management"}
      role="member"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/member"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              ← Back to Dashboard
            </Link>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              My Tasks
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              View and manage your assigned tasks.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={CheckCircle2}
            label="Completed"
            value={tasks.filter((t) => t.status === "Completed").length.toString()}
          />
          <StatCard
            icon={Clock3}
            label="In Progress"
            value={tasks.filter((t) => t.status === "In Progress").length.toString()}
          />
          <StatCard
            icon={FileText}
            label="Todo"
            value={tasks.filter((t) => t.status === "Todo").length.toString()}
          />
          <StatCard
            icon={CalendarDays}
            label="Total"
            value={tasks.length.toString()}
          />
        </div>

        <section className="rounded-xl border border-border bg-card">
          <div className="border-b border-border p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Your Tasks</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tasks assigned to you across your organization.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-border">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold">{task.title}</h4>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {task.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      task.status === "Completed"
                        ? "bg-success/10 text-success"
                        : task.status === "In Progress"
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {task.status}
                  </span>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      task.priority === "High"
                        ? "bg-destructive/10 text-destructive"
                        : task.priority === "Medium"
                          ? "bg-warning/10 text-warning"
                          : "bg-primary/10 text-primary"
                    }`}
                  >
                    {task.priority}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Due {task.dueDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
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

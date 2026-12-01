"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Clock3,
  ListTodo,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";

const features = [
  {
    icon: ListTodo,
    title: "Simple task management",
    description:
      "Create, organize, and manage your tasks from one focused workspace.",
  },
  {
    icon: Target,
    title: "Prioritize what matters",
    description:
      "Know which tasks need your attention first and stay focused on important work.",
  },
  {
    icon: Clock3,
    title: "Stay on schedule",
    description:
      "Set deadlines and keep track of upcoming work before it becomes overwhelming.",
  },
  {
    icon: BarChart3,
    title: "Track your progress",
    description:
      "See what you've completed and understand how you're progressing toward your goals.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create",
    description:
      "Add the tasks you need to accomplish and give each one a clear purpose.",
  },
  {
    number: "02",
    title: "Organize",
    description:
      "Set priorities, deadlines, and status so you always know what comes next.",
  },
  {
    number: "03",
    title: "Complete",
    description:
      "Work through your tasks, track your progress, and turn your plans into results.",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Stay focused",
    description:
      "Keep your attention on the work that actually matters instead of juggling scattered to-do lists.",
  },
  {
    icon: ShieldCheck,
    title: "Keep things simple",
    description:
      "Eltask gives you the essentials without overwhelming you with unnecessary complexity.",
  },
  {
    icon: Users,
    title: "Built for real work",
    description:
      "Whether you're studying, working, freelancing, or managing projects, Eltask fits into your workflow.",
  },
];

const initialPreviewTasks = [
  {
    id: 1,
    title: "Finish project proposal",
    priority: "High",
    done: true,
  },
  {
    id: 2,
    title: "Review team tasks",
    priority: "Medium",
    done: false,
  },
  {
    id: 3,
    title: "Update portfolio",
    priority: "Low",
    done: false,
  },
];

export default function Home() {
  const [previewTasks, setPreviewTasks] = useState(initialPreviewTasks);
  const [activeTab, setActiveTab] = useState("Overview");

  const togglePreviewTask = (id: number) => {
    setPreviewTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const completedCount =
    6 + previewTasks.filter((task) => task.done).length;
  const inProgressCount =
    8 - previewTasks.filter((task) => task.done).length;

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative">
        {/* Ambient Background Grid & Radial Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(100,116,139,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.07)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16),transparent_60%)] dark:bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_60%)]" />

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-28">
          <div className="mx-auto max-w-4xl text-center">
            {/* Floating App Icon Badge */}
            <div className="animate-fade-up mb-6 flex flex-col items-center">
              <div className="animate-float group relative inline-flex items-center justify-center rounded-2xl border border-primary/25 bg-card p-2 shadow-md transition-transform duration-300 hover:scale-105">
                <div className="absolute -inset-1 -z-10 rounded-2xl bg-primary/20 opacity-60 blur-md transition-opacity group-hover:opacity-100" />
                <img
                  src="/eltask-logo.jpg"
                  alt="Eltask Logo"
                  width="64"
                  height="64"
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Pill Badge */}
            <div className="animate-fade-up-delay-1 mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              A simpler way to manage your work
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up-delay-1 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Turn your tasks
              <span className="mt-1 block bg-gradient-to-r from-primary via-blue-500 to-emerald-500 bg-clip-text text-transparent">
                into progress.
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Eltask helps you organize your work, prioritize what matters,
              stay on schedule, and keep track of your progress — all in one
              simple workspace.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-delay-2 mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/register"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 sm:text-base"
              >
                <span>Get started for free</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/60 sm:text-base"
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Interactive Product Preview */}
          <div className="animate-fade-up-delay-3 relative mx-auto mt-16 max-w-6xl sm:mt-20">
            <div className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-gradient-to-r from-primary/20 via-blue-500/10 to-emerald-500/15 blur-3xl" />

            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl transition-all duration-500 hover:border-primary/30">
              {/* Browser header */}
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                </div>

                <div className="mx-auto hidden h-7 max-w-sm flex-1 items-center justify-center rounded-md border border-border/60 bg-background/80 px-3 text-[11px] text-muted-foreground sm:flex">
                  app.eltask.io/dashboard
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
                  <Sparkles className="h-3 w-3" />
                  Interactive preview
                </span>
              </div>

              <div className="grid min-h-[440px] md:grid-cols-[200px_1fr]">
                {/* Sidebar */}
                <aside className="hidden border-r border-border bg-muted/20 p-5 md:block">
                  <div className="mb-8 flex items-center gap-2.5 rounded-xl border border-border bg-card p-3 shadow-sm">
                    <img
                      src="/eltask-logo.jpg"
                      alt="Eltask"
                      width="32"
                      height="32"
                      className="rounded-lg"
                    />
                    <span className="font-bold tracking-tight">Eltask</span>
                  </div>

                  <div className="space-y-1.5">
                    {["Overview", "My Tasks", "Completed", "Settings"].map(
                      (label) => {
                        const active = activeTab === label;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setActiveTab(label)}
                            className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                              active
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            }`}
                          >
                            {label}
                          </button>
                        );
                      }
                    )}
                  </div>
                </aside>

                {/* Dashboard */}
                <div className="p-5 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {activeTab} • Live Workspace
                      </p>

                      <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                        Good morning 👋
                      </h3>
                    </div>

                    <Link
                      href="/register"
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:scale-[1.02] hover:opacity-95"
                    >
                      + New task
                    </Link>
                  </div>

                  {/* Stats */}
                  <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                      { value: "12", label: "Total tasks", accent: "" },
                      {
                        value: String(inProgressCount),
                        label: "In progress",
                        accent: "text-primary",
                      },
                      { value: "3", label: "Due today", accent: "text-warning" },
                      {
                        value: String(completedCount),
                        label: "Completed",
                        accent: "text-success",
                      },
                    ].map(({ value, label, accent }) => (
                      <div
                        key={label}
                        className="rounded-xl border border-border bg-background p-4 transition-all duration-200 hover:border-primary/40 hover:shadow-sm"
                      >
                        <p
                          className={`text-xl font-bold transition-all sm:text-2xl ${accent}`}
                        >
                          {value}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tasks */}
                  <div className="mt-7">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-semibold">
                        Today&apos;s tasks{" "}
                        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                          (click to toggle)
                        </span>
                      </h4>
                      <span className="text-xs font-medium text-primary">
                        View all
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {previewTasks.map((task) => (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => togglePreviewTask(task.id)}
                          className="group flex w-full items-center gap-3 rounded-xl border border-border bg-background p-3 text-left transition-all duration-200 hover:border-primary/40 hover:bg-muted/30 sm:p-4"
                        >
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                              task.done
                                ? "scale-105 border-success bg-success text-white"
                                : "border-muted-foreground/40 group-hover:border-primary"
                            }`}
                          >
                            {task.done && <Check className="h-3 w-3" />}
                          </div>

                          <span
                            className={`min-w-0 flex-1 truncate text-xs font-medium transition-colors sm:text-sm ${
                              task.done
                                ? "text-muted-foreground line-through"
                                : "text-foreground"
                            }`}
                          >
                            {task.title}
                          </span>

                          <span
                            className={`hidden rounded-full px-2.5 py-1 text-[10px] font-semibold sm:inline-block ${
                              task.priority === "High"
                                ? "bg-danger/10 text-danger"
                                : task.priority === "Medium"
                                  ? "bg-warning/15 text-warning"
                                  : "bg-primary/10 text-primary"
                            }`}
                          >
                            {task.priority}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Eltask? */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                What is Eltask?
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Your work deserves a place that keeps you organized.
              </h2>
            </div>

            <div>
              <p className="leading-7 text-muted-foreground">
                Eltask is a task management platform designed to help you take
                control of your daily work. Instead of keeping tasks in your
                head, scattered notes, or multiple apps, Eltask gives you one
                focused space to plan, organize, and complete your work.
              </p>

              <p className="mt-5 leading-7 text-muted-foreground">
                Whether you&apos;re a student managing assignments, a
                professional handling deadlines, a freelancer juggling projects,
                or simply trying to become more productive, Eltask helps turn
                your plans into actionable progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Everything you need
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Productivity without the complexity.
            </h2>

            <p className="mt-4 text-muted-foreground">
              Eltask gives you the tools you need to stay organized without
              making productivity feel like another task.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-semibold transition-colors group-hover:text-primary">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-border bg-muted/30"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              How it works
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Simple enough to start. Powerful enough to keep using.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-transparent bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:bg-card hover:shadow-md"
              >
                <span className="text-5xl font-extrabold text-primary/20 transition-colors duration-300 group-hover:text-primary/40">
                  {step.number}
                </span>

                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Eltask */}
      <section id="about">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Why Eltask?
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Less managing. More doing.
              </h2>

              <p className="mt-5 leading-7 text-muted-foreground">
                Your productivity system should help you work, not become
                something else you have to manage.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="group rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-4 font-semibold">{benefit.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-blue-700 px-6 py-16 text-center text-primary-foreground shadow-2xl shadow-primary/20 sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

          <CheckCircle2 className="mx-auto h-10 w-10 opacity-95" />

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to turn your plans into progress?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 opacity-90 sm:text-base">
            Create your Eltask account and start organizing the work that
            matters to you.
          </p>

          <Link
            href="/register"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:text-base"
          >
            <span>Get started for free</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold">
              <img
                src="/eltask-logo.jpg"
                alt="Eltask"
                width="24"
                height="24"
                className="rounded-lg"
              />
              <span>Eltask</span>
            </Link>

            <p className="mt-1 text-xs text-muted-foreground">
              Plan your work. Get things done.
            </p>
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Eltask. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
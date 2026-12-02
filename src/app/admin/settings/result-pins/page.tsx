import Link from "next/link";
import { ArrowRight, KeyRound, Sparkles, Users } from "lucide-react";
import { ResultPinsNavigation } from "@/components/admin/result-pins-navigation";

const workflows = [
  {
    href: "/admin/settings/result-pins/student",
    title: "Student PINs",
    description: "Generate PINs for one student or a whole class, then print or notify guardians.",
    icon: Users,
    action: "Manage student PINs",
  },
  {
    href: "/admin/settings/result-pins/scratch-cards",
    title: "Scratch cards",
    description: "Create PIN batches for distribution and manage cards that have not been assigned to a student.",
    icon: Sparkles,
    action: "Manage scratch cards",
  },
];

export default function ResultPinsHomePage() {
  return (
    <main className="min-h-screen pb-12">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
        <header className="border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-brand">
            <KeyRound className="h-4 w-4" /> Results operations
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Result access PINs</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Choose what you need to do. Each workspace keeps its PIN creation and records together.
          </p>
        </header>

        <ResultPinsNavigation active="home" />

        <section aria-label="Choose a PIN workflow" className="grid gap-4 md:grid-cols-2">
          {workflows.map((workflow) => {
            const Icon = workflow.icon;

            return (
              <Link
                key={workflow.href}
                href={workflow.href}
                className="group flex min-h-56 flex-col border border-border bg-surface p-6 transition hover:border-brand hover:shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-xl font-semibold text-foreground">{workflow.title}</h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-muted">{workflow.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                  {workflow.action}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </section>

        <Link
          href="/admin/settings"
          className="inline-flex items-center text-sm font-medium text-brand hover:underline"
        >
          Back to settings
        </Link>
      </div>
    </main>
  );
}

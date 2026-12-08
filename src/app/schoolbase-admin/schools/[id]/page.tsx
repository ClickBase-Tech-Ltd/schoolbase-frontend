import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Building2, Mail, MapPin, Phone, ShieldCheck, BadgeInfo, Settings2 } from "lucide-react";
import AdminPageShell from "@/components/admin-page-shell";
import { resolveSchoolAssetUrl } from "@/lib/asset-urls";

type SchoolDetail = {
  id: string;
  name: string;
  logoUrl: string | null;
  country: string | null;
  email: string | null;
  phone: string | null;
  tagline: string | null;
  address: string | null;
  city?: string | null;
  plan: string;
  status: string;
  currency?: string;
  timezone?: string;
  termCount?: number;
  websiteEnabled?: boolean;
  showPositions?: boolean;
  admissionsCapabilityEnabled?: boolean;
  admissionsEnabled?: boolean;
  tuitionFinancingParticipationEnabled?: boolean;
  enabledPhases?: string[];
  academicWorkflow?: {
    resultSheetCount: number;
    assessmentCount: number;
    averageCompletion: number | null;
    latestPublishedAt: string | null;
    statuses: Array<{
      status: string;
      count: number;
      averageCompletion: number | null;
      latestPublishedAt: string | null;
    }>;
  };
  isVerified?: boolean;
  trialEndsAt: string | null;
  createdAt: string;
  principalName?: string | null;
  principalComment?: string | null;
  stampUrl?: string | null;
  principalSignatureUrl?: string | null;
};

function formatDate(value?: string | null) {
  if (!value) return "n/a";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "n/a"
    : date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function statusLabel(status: string) {
  return status.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default async function Page({ params }: { params?: Record<string, string> }) {
  const resolvedParams = await Promise.resolve(params);
  const schoolId = resolvedParams?.id;
  if (!schoolId) {
    notFound();
  }

  const headersList = await headers();
  const cookieHeader = headersList.get("cookie") || "";
  const forwardedProto = headersList.get("x-forwarded-proto") || "http";
  const forwardedHost = headersList.get("x-forwarded-host") || headersList.get("host") || "localhost:3000";
  const baseUrl = `${forwardedProto}://${forwardedHost}`;

  const response = await fetch(`${baseUrl}/schoolbase-admin/api/schools/${schoolId}`, {
    headers: {
      Cookie: cookieHeader,
      "Content-Type": "application/json",
    },
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    notFound();
  }

  const school = await response.json().catch(() => null) as SchoolDetail | null;
  if (!school?.id) {
    notFound();
  }

  let logoUrl = resolveSchoolAssetUrl(school.logoUrl);

  // If the stored value maps to the session-protected admin route, prefer the public school-logo route with id
  if (logoUrl === "/api/admin/school-logo") {
    logoUrl = `/api/school-logo/${encodeURIComponent(school.id)}`;
  }

  return (
    <AdminPageShell
      title="School profile"
      subtitle={school.name}
      actions={
        <Link
          href="/schoolbase-admin/schools"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:border-brand hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to schools
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-brand/10 text-2xl font-semibold text-brand shadow-sm">
                {logoUrl ? (
                  <img src={logoUrl} alt={`${school.name} logo`} className="h-full w-full object-cover" />
                ) : (
                  <span>{getInitials(school.name)}</span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-xl font-semibold text-foreground">{school.name}</h2>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{school.plan}</span>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                    {school.isVerified ? "✓ Verified" : "Unverified"}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{school.status}</span>
                </div>
                {school.tagline ? <p className="mt-2 text-sm text-muted">{school.tagline}</p> : null}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[320px]">
              <div className="rounded-2xl border border-border bg-background p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Trial ends</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{formatDate(school.trialEndsAt)}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Registered</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{formatDate(school.createdAt)}</p>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Settings2 className="h-4 w-4 text-brand" /> Configuration
                </div>
                <p className="mt-1 text-sm text-muted">Saved school settings, not a measure of feature usage.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Website", school.websiteEnabled],
                    ["Admissions available", school.admissionsCapabilityEnabled],
                    ["Admissions enabled", school.admissionsEnabled],
                    ["Tuition financing participation", school.tuitionFinancingParticipationEnabled],
                    ["Show pupil positions", school.showPositions],
                  ].map(([label, enabled]) => (
                    <div key={String(label)} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5">
                      <span className="text-sm text-foreground">{label}</span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${enabled ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                        {enabled ? "On" : "Off"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-xs uppercase tracking-wide text-muted">Enabled phases</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {school.enabledPhases?.length
                        ? school.enabledPhases.map((phase) => <span key={phase} className="rounded-full bg-brand/10 px-2 py-1 text-xs font-medium text-brand">{statusLabel(phase)}</span>)
                        : <span className="text-sm text-muted">None recorded</span>}
                    </div>
                  </div>
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-xs uppercase tracking-wide text-muted">Academic calendar</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{school.termCount ?? "—"} terms / year</p>
                  </div>
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-xs uppercase tracking-wide text-muted">Locale</p>
                    <p className="mt-2 break-all text-sm font-semibold text-foreground">{school.currency || "—"} · {school.timezone || "Timezone not set"}</p>
                  </div>
                </div>
              </section>

              <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <BookOpenCheck className="h-4 w-4 text-brand" /> Academic workflow
                </div>
                <p className="mt-1 text-sm text-muted">Aggregate assessment and result-sheet progress. No pupil marks are included.</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["Assessments", school.academicWorkflow?.assessmentCount ?? 0],
                    ["Result sheets", school.academicWorkflow?.resultSheetCount ?? 0],
                    ["Avg. completion", school.academicWorkflow?.averageCompletion == null ? "—" : `${Math.round(school.academicWorkflow.averageCompletion)}%`],
                    ["Latest publication", formatDate(school.academicWorkflow?.latestPublishedAt)],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="rounded-xl bg-background p-3">
                      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
                      <p className="mt-2 break-words text-sm font-semibold text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Result sheets by workflow status</p>
                  <div className="flex flex-wrap gap-2">
                    {school.academicWorkflow?.statuses.length
                      ? school.academicWorkflow.statuses.map((item) => (
                        <span key={item.status} className="rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground">
                          {statusLabel(item.status)} <strong>{item.count}</strong>
                          {item.averageCompletion == null ? "" : ` · ${Math.round(item.averageCompletion)}%`}
                        </span>
                      ))
                      : <span className="text-sm text-muted">No result sheets have been recorded.</span>}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Building2 className="h-4 w-4 text-brand" /> Contact & location
            </div>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted">
                  <Mail className="h-4 w-4" /> Email
                </div>
                <p className="mt-2 break-words text-sm font-medium text-foreground">{school.email || "Not set"}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted">
                  <Phone className="h-4 w-4" /> Phone
                </div>
                <p className="mt-2 break-words text-sm font-medium text-foreground">{school.phone || "Not set"}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted">
                  <MapPin className="h-4 w-4" /> Location
                </div>
                <p className="mt-2 break-words text-sm font-medium text-foreground">
                  {[school.address, school.city, school.country].filter(Boolean).join(" • ") || "Not set"}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-brand" /> School details
              </div>
              <div className="mt-5 space-y-4 text-sm text-foreground">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Principal</p>
                  <p className="mt-1">{school.principalName || "Not set"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Principal comment</p>
                  <p className="mt-1 text-muted">{school.principalComment || "Not set"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Verification</p>
                  <p className="mt-1">{school.isVerified ? "Verified school" : "Not verified"}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <BadgeInfo className="h-4 w-4 text-brand" /> Branding assets
              </div>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl border border-border bg-background p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Stamp</p>
                  <p className="mt-2 text-sm text-foreground">{school.stampUrl ? "Available" : "Not set"}</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Signature</p>
                  <p className="mt-2 text-sm text-foreground">{school.principalSignatureUrl ? "Available" : "Not set"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminPageShell>
  );
}

import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeInfo,
  BookOpenCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Settings2,
  ShieldCheck,
} from "lucide-react";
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
  phasesInUse: string[];
  academicWorkflow?: {
    assessmentCount: number;
    resultRecordCount: number;
    publishedResultRecordCount: number;
    latestPublishedAt: string | null;
    statuses: Array<{
      status: string;
      count: number;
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
  if (!value) return "Not recorded";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not recorded"
    : date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatPublishedDate(value?: string | null) {
  if (!value) return "No results published";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "No results published"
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

function ProfileMetric({
  label,
  value,
  detail,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: typeof Building2;
  accent: string;
}) {
  return (
    <article className="border border-border bg-surface p-4 shadow-sm transition hover:border-brand/30 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[.13em] text-muted">{label}</p>
          <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-foreground">{value}</p>
          <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
        </div>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${accent}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </article>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Building2;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand/15 bg-brand/5 text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <h2 className="font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-muted">{description}</p>
      </div>
    </div>
  );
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

  const planLabel = statusLabel(school.plan);
  const schoolStatusLabel = statusLabel(school.status);

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-2 py-6 sm:px-8 sm:py-8 lg:px-12">
      <header className="border border-border bg-surface px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-brand/15 bg-brand/5 text-xl font-bold text-brand sm:h-20 sm:w-20">
              {logoUrl ? (
                <Image src={logoUrl} alt={`${school.name} logo`} width={80} height={80} unoptimized className="h-full w-full object-contain p-1.5" />
              ) : (
                <span>{getInitials(school.name) || "S"}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-brand">
                <span className="h-2 w-2 bg-brand" />
                School operations
              </div>
              <h1 className="mt-2 break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{school.name}</h1>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                {school.tagline || "School profile, configuration and academic workflow overview."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground">{planLabel} plan</span>
                <span className={`border px-2.5 py-1 text-xs font-semibold ${school.status === "ACTIVE" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
                  {schoolStatusLabel}
                </span>
                <span className={`border px-2.5 py-1 text-xs font-semibold ${school.isVerified ? "border-sky-200 bg-sky-50 text-sky-800" : "border-border bg-background text-muted"}`}>
                  {school.isVerified ? "Verified" : "Not verified"}
                </span>
              </div>
            </div>
          </div>
          <Link
            href="/schoolbase-admin/schools"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-[#0A66C2]/20 bg-white px-4 text-sm font-semibold text-[#0A66C2] transition hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/5"
          >
            <ArrowLeft className="h-4 w-4" />
            School directory
          </Link>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border border-border bg-surface px-4 py-3 text-xs text-muted">
        <span className="inline-flex items-center gap-2 font-semibold text-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Aggregate school information
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>Registered {formatDate(school.createdAt)}</span>
          <span>Trial ends {formatDate(school.trialEndsAt)}</span>
        </div>
      </div>

      <section aria-label="Academic workflow summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <ProfileMetric
          label="Assessments"
          value={school.academicWorkflow?.assessmentCount ?? 0}
          detail="Created for this school"
          icon={BookOpenCheck}
          accent="bg-sky-50 text-sky-700"
        />
        <ProfileMetric
          label="Result records"
          value={school.academicWorkflow?.resultRecordCount ?? 0}
          detail="Saved student subject results"
          icon={Building2}
          accent="bg-brand/10 text-brand"
        />
        <ProfileMetric
          label="Published records"
          value={school.academicWorkflow?.publishedResultRecordCount ?? 0}
          detail="Result records currently published"
          icon={CheckCircle2}
          accent="bg-emerald-50 text-emerald-700"
        />
        <ProfileMetric
          label="Latest results published"
          value={formatPublishedDate(school.academicWorkflow?.latestPublishedAt)}
          detail="Date of the latest published result record"
          icon={CalendarDays}
          accent="bg-violet-50 text-violet-700"
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
        <article className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={Settings2}
            title="Saved configuration"
            description="Current school settings. These do not indicate feature usage."
          />
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {[
              ["School website", school.websiteEnabled],
              ["Admissions available", school.admissionsCapabilityEnabled],
              ["Admissions enabled", school.admissionsEnabled],
              ["Tuition financing", school.tuitionFinancingParticipationEnabled],
              ["Show pupil positions", school.showPositions],
            ].map(([label, enabled]) => (
              <div key={String(label)} className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
                <span className="text-sm text-foreground">{label}</span>
                <span className={`inline-flex shrink-0 items-center gap-1 border px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${enabled ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-border bg-surface text-muted"}`}>
                  {enabled ? <CheckCircle2 className="h-3 w-3" /> : null}
                  {enabled ? "Enabled" : "Off"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Phases in use</p>
              <p className="mt-1 text-[10px] text-muted">Based on phases assigned to classes.</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {school.phasesInUse.length
                  ? school.phasesInUse.map((phase) => (
                    <span key={phase} className="border border-brand/15 bg-brand/5 px-2 py-1 text-xs font-semibold text-brand">{statusLabel(phase)}</span>
                  ))
                  : <span className="text-sm text-muted">No classes using a school phase</span>}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Academic calendar</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{school.termCount ?? "—"} terms per year</p>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Locale</p>
              <p className="mt-2 break-words text-sm font-semibold text-foreground">{school.currency || "—"}</p>
              <p className="mt-1 break-words text-xs text-muted">{school.timezone || "Timezone not set"}</p>
            </div>
          </div>
        </article>

        <article className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={BookOpenCheck}
            title="Academic workflow"
            description="Assessments and aggregate result records. No pupil marks or individual records are included."
          />
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="border border-border bg-background px-3 py-2 text-foreground">
              <strong>{school.academicWorkflow?.resultRecordCount.toLocaleString() ?? "0"}</strong> result records
            </span>
            <span className="border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800">
              <strong>{school.academicWorkflow?.publishedResultRecordCount.toLocaleString() ?? "0"}</strong> published
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {school.academicWorkflow?.statuses.length ? (
              school.academicWorkflow.statuses.map((item) => (
                  <div key={item.status} className="border border-border bg-background p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-foreground">{statusLabel(item.status)}</span>
                      <span className="text-sm font-bold text-foreground">{item.count.toLocaleString()}</span>
                    </div>
                  </div>
                ))
            ) : (
              <p className="border border-border bg-background px-3 py-4 text-sm text-muted">No assessments have been recorded.</p>
            )}
          </div>
        </article>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <article className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={Building2}
            title="Contact & location"
            description="School contact details and registered location."
          />
          <div className="mt-5 divide-y divide-border border-y border-border">
            <div className="flex items-start gap-3 py-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Email</p>
                <p className="mt-1 break-words text-sm font-medium text-foreground">{school.email || "Not set"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 py-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Phone</p>
                <p className="mt-1 break-words text-sm font-medium text-foreground">{school.phone || "Not set"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 py-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Location</p>
                <p className="mt-1 break-words text-sm font-medium text-foreground">
                  {[school.address, school.city, school.country].filter(Boolean).join(" · ") || "Not set"}
                </p>
              </div>
            </div>
          </div>
        </article>

        <article className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={ShieldCheck}
            title="School details"
            description="Administrative and verification information."
          />
          <dl className="mt-5 divide-y divide-border border-y border-border">
            <div className="py-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Principal</dt>
              <dd className="mt-1 break-words text-sm font-medium text-foreground">{school.principalName || "Not set"}</dd>
            </div>
            <div className="py-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Principal comment</dt>
              <dd className="mt-1 break-words text-sm text-foreground">{school.principalComment || "Not set"}</dd>
            </div>
            <div className="py-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.13em] text-muted">Verification</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{school.isVerified ? "Verified school" : "Not verified"}</dd>
            </div>
          </dl>
        </article>

        <article className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SectionHeading
            icon={BadgeInfo}
            title="Branding assets"
            description="Availability of school document assets."
          />
          <div className="mt-5 space-y-2">
            {[
              ["School logo", Boolean(school.logoUrl)],
              ["School stamp", Boolean(school.stampUrl)],
              ["Principal signature", Boolean(school.principalSignatureUrl)],
            ].map(([label, available]) => (
              <div key={String(label)} className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
                <span className="text-sm text-foreground">{label}</span>
                <span className={`inline-flex shrink-0 items-center gap-1 border px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${available ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-border bg-surface text-muted"}`}>
                  {available ? <CheckCircle2 className="h-3 w-3" /> : null}
                  {available ? "Available" : "Not set"}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpenCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe2,
  GraduationCap,
  Landmark,
  LibraryBig,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";

type WorkflowMetric = {
  status: string;
  count: number;
  resultCount?: number;
  publishedResultCount?: number;
  latestPublishedAt?: string | null;
};

type InsightSchool = {
  id: string;
  name: string;
  logoUrl: string | null;
  country: string;
  plan: string;
  status: string;
  currency: string;
  timezone: string;
  termCount: number;
  websiteEnabled: boolean;
  showPositions: boolean;
  admissionsCapabilityEnabled: boolean;
  admissionsEnabled: boolean;
  tuitionFinancingParticipationEnabled: boolean;
  phasesInUse: string[];
  assessmentCount: number;
  resultRecordCount: number;
  publishedResultRecordCount: number;
  schoolCounts: {
    pupils: number;
    activePupils: number;
    teachers: number;
    bursars: number;
    staff: number;
    schoolAdmins: number;
    classes: number;
    subjects: number;
    guardians: number;
    assessments: number;
    academicYears: number;
    resultSheets: number;
  };
  assessmentWorkflow: WorkflowMetric[];
};

type SchoolCommunity = InsightSchool["schoolCounts"];

type InsightsResponse = {
  schools: InsightSchool[];
  summary: {
    schoolCount: number;
    schoolCommunity: SchoolCommunity;
    configuration: {
      websiteEnabled: number;
      admissionsAvailable: number;
      admissionsEnabled: number;
      financingEnabled: number;
    };
    phaseCounts: Array<{ phase: string; count: number }>;
    academicWorkflow: {
      assessmentCount: number;
      resultRecordCount: number;
      publishedResultRecordCount: number;
      latestPublishedAt: string | null;
      statuses: WorkflowMetric[];
    };
  };
  pagination: { page: number; limit: number; total: number; pages: number };
};

const pageSize = 25;

function formatDate(value: string | null) {
  if (!value) return "No publication recorded";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "No publication recorded"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function statusLabel(status: string) {
  return status.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function MetricCard({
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
          <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{value}</p>
          <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
        </div>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${accent}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </article>
  );
}

function CommunityMetric({
  label,
  value,
  detail,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number | string;
  detail: string;
  icon: typeof Building2;
  accent: string;
}) {
  return (
    <article className="flex min-w-0 items-start gap-3 border border-border bg-surface p-4 shadow-sm">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${accent}`}>
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[.12em] text-muted">{label}</p>
        <p className="mt-1 text-2xl font-semibold leading-none text-foreground">{value}</p>
        <p className="mt-1 truncate text-[11px] text-muted">{detail}</p>
      </div>
    </article>
  );
}

function SettingIndicator({ label, enabled }: { label: string; enabled: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-2.5">
      <span className="text-sm text-foreground">{label}</span>
      <span className={`inline-flex shrink-0 items-center gap-1 border px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${enabled ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-border bg-surface text-muted"}`}>
        {enabled ? <CheckCircle2 className="h-3 w-3" /> : null}
        {enabled ? "Enabled" : "Off"}
      </span>
    </div>
  );
}

function WorkflowList({ metrics }: { metrics: WorkflowMetric[] }) {
  if (!metrics.length) {
    return <p className="text-sm text-muted">No assessments have been recorded.</p>;
  }

  const total = metrics.reduce((sum, metric) => sum + metric.count, 0);
  return (
    <div className="space-y-3">
      <div className="flex h-2 overflow-hidden bg-background" aria-label="Assessments by workflow status">
        {metrics.map((metric, index) => (
          <span
            key={metric.status}
            title={`${statusLabel(metric.status)}: ${metric.count} assessments`}
            className={index % 2 === 0 ? "bg-brand" : "bg-sky-300"}
            style={{ width: `${total ? (metric.count / total) * 100 : 0}%` }}
          />
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {metrics.map((metric) => {
          return (
            <div key={metric.status} className="border border-border bg-background p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">{statusLabel(metric.status)}</span>
                <span className="text-sm font-bold text-foreground">{metric.count.toLocaleString()}</span>
              </div>
              <p className="mt-1 text-[10px] text-muted">
                {metric.resultCount == null
                  ? `${metric.count.toLocaleString()} assessments`
                  : `${metric.resultCount.toLocaleString()} result records · ${(metric.publishedResultCount ?? 0).toLocaleString()} published`}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SchoolLogo({ school }: { school: InsightSchool }) {
  const [failed, setFailed] = useState(false);
  const logoUrl = school.logoUrl ? `/api/school-logo/${encodeURIComponent(school.id)}` : null;
  const initials = school.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-brand/15 bg-brand/5 text-brand">
      {logoUrl && !failed ? (
        <Image
          src={logoUrl}
          alt={`${school.name} logo`}
          width={48}
          height={48}
          unoptimized
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span aria-label={`${school.name} initials`} className="text-sm font-bold">{initials || "S"}</span>
      )}
    </div>
  );
}

function SchoolCard({ school }: { school: InsightSchool }) {
  const schoolCounts = school.schoolCounts;
  const footprint = [
    { label: "Students", value: schoolCounts.pupils.toLocaleString(), detail: `${schoolCounts.activePupils.toLocaleString()} active`, icon: GraduationCap },
    { label: "Teachers", value: schoolCounts.teachers.toLocaleString(), detail: "active accounts", icon: Users },
    { label: "Bursars", value: schoolCounts.bursars.toLocaleString(), detail: "active accounts", icon: Landmark },
    { label: "Other staff", value: schoolCounts.staff.toLocaleString(), detail: "active accounts", icon: BriefcaseBusiness },
    { label: "Classes", value: schoolCounts.classes.toLocaleString(), detail: "configured", icon: Building2 },
    { label: "Subjects", value: schoolCounts.subjects.toLocaleString(), detail: "configured", icon: LibraryBig },
    { label: "Guardians", value: schoolCounts.guardians.toLocaleString(), detail: "registered", icon: Users },
    { label: "Assessments", value: schoolCounts.assessments.toLocaleString(), detail: "created", icon: BookOpen },
    { label: "Academic years", value: schoolCounts.academicYears.toLocaleString(), detail: "configured", icon: CalendarRange },
  ];

  return (
    <details className="group border border-border bg-surface shadow-sm">
      <summary className="flex cursor-pointer list-none items-start gap-3 p-4 [&::-webkit-details-marker]:hidden sm:p-5">
        <SchoolLogo school={school} />
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold text-foreground transition group-hover:text-brand">{school.name}</h3>
          <p className="mt-1 text-xs text-muted">
            {school.country} <span aria-hidden="true">·</span> {school.currency} <span aria-hidden="true">·</span> {school.termCount} terms/year
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="border border-border bg-background px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-foreground">{statusLabel(school.plan)}</span>
            <span className={`border px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${school.status === "ACTIVE" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
              {statusLabel(school.status)}
            </span>
            {school.phasesInUse.map((phase) => (
              <span key={phase} className="border border-brand/15 bg-brand/5 px-2 py-1 text-[10px] font-semibold text-brand">{statusLabel(phase)}</span>
            ))}
            {!school.phasesInUse.length ? <span className="text-xs text-muted">No classes using a school phase</span> : null}
          </div>
        </div>
        <ChevronDown aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>

      <div className="border-t border-border px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="flex justify-end pt-3">
          <Link
            href={`/schoolbase-admin/schools/${encodeURIComponent(school.id)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            View profile <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-9">
          {footprint.map(({ label, value, detail, icon: Icon }) => (
            <div key={label} className="flex min-w-0 items-center gap-2 bg-background px-2.5 py-2">
              <Icon className="h-3.5 w-3.5 shrink-0 text-muted" />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{label}</p>
                <p className="truncate text-sm font-bold text-foreground" title={`${value} ${detail}`}>{value}</p>
                <p className="truncate text-[10px] text-muted">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 border-t border-border pt-4 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-muted">
              <Settings2 className="h-3.5 w-3.5" /> Saved configuration
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <SettingIndicator label="Website" enabled={school.websiteEnabled} />
              <SettingIndicator label="Admissions" enabled={school.admissionsEnabled} />
              <SettingIndicator label="Financing" enabled={school.tuitionFinancingParticipationEnabled} />
              <SettingIndicator label="Show positions" enabled={school.showPositions} />
            </div>
            <p className="mt-2 text-xs text-muted">
              Admissions capability: {school.admissionsCapabilityEnabled ? "available" : "not available"}
            </p>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-muted">
                <BookOpenCheck className="h-3.5 w-3.5" /> Academic workflow
              </p>
              <span className="text-right text-xs font-semibold text-foreground">
                {school.assessmentCount.toLocaleString()} assessments
                <span className="block text-[10px] font-normal text-muted">
                  {school.resultRecordCount.toLocaleString()} result records · {school.publishedResultRecordCount.toLocaleString()} published
                </span>
              </span>
            </div>
            <WorkflowList metrics={school.assessmentWorkflow} />
          </div>
        </div>
      </div>
    </details>
  );
}

export default function SchoolInsightsPage() {
  const [data, setData] = useState<InsightsResponse | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [countryInput, setCountryInput] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({
      page: String(page),
      limit: String(pageSize),
      country: country || "ALL",
      status,
    });
    if (search) params.set("search", search);

    const fetchInsights = async () => {
      try {
        const response = await fetch(`/schoolbase-admin/api/school-insights?${params.toString()}`, {
          credentials: "include",
          cache: "no-store",
        });
        const body = await response.json().catch(() => null);
        if (!response.ok) {
          throw new Error(body?.message || `Could not load school insights (HTTP ${response.status}).`);
        }
        if (!body?.summary || !Array.isArray(body.schools) || !body.pagination) {
          throw new Error("The school insights response was incomplete. Please refresh and try again.");
        }
        if (active) {
          setData(body as InsightsResponse);
          setError(null);
          setLastUpdated(new Date());
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load school insights.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchInsights();
    return () => { active = false; };
  }, [country, page, refreshToken, search, status]);

  const totalSchools = data?.summary.schoolCount ?? 0;
  const community = data?.summary.schoolCommunity;
  const configuration = data?.summary.configuration;
  const workflow = data?.summary.academicWorkflow;
  const hasFilters = Boolean(searchInput.trim() || country || status !== "ALL");

  const setFilterLoading = () => setLoading(true);
  const applyCountry = () => {
    setCountry(countryInput.trim().toUpperCase());
    setPage(1);
  };
  const clearFilters = () => {
    setLoading(true);
    setSearchInput("");
    setSearch("");
    setCountryInput("");
    setCountry("");
    setStatus("ALL");
    setPage(1);
  };
  const refresh = () => {
    setLoading(true);
    setRefreshToken((token) => token + 1);
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-2 py-6 sm:px-8 sm:py-8 lg:px-12">
      <style>{`@keyframes insights-pulse { 0%,100% { opacity: 1; box-shadow: 0 0 0 0 rgb(10 102 194 / .4) } 50% { opacity: .55; box-shadow: 0 0 0 7px rgb(10 102 194 / 0) } } @keyframes insights-scan { from { transform: translateX(-100%) } to { transform: translateX(100%) } } .insights-hero { position: relative; overflow: hidden; } .insights-scan { position: absolute; inset: 0 auto 0 0; width: 33%; background: linear-gradient(to right, transparent, rgb(10 102 194 / .10), transparent); animation: insights-scan 3.2s linear infinite; pointer-events: none; } .insights-pulse { animation: insights-pulse 0.9s ease-in-out infinite; } @media (prefers-reduced-motion: reduce) { .insights-scan, .insights-pulse { animation: none; } }`}</style>
      <header className="insights-hero relative overflow-hidden border border-border bg-surface px-6 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-10">
        <div className="insights-scan" aria-hidden="true" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-brand">
              <span className="insights-pulse h-2.5 w-2.5 rounded-full bg-brand" />
              School operations
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">School Insights</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Understand how schools are configured and monitor aggregate academic workflow progress across the platform.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schoolbase-admin/schools"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#0A66C2]/20 bg-white px-4 text-sm font-semibold text-[#0A66C2] transition hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/5"
            >
              <Building2 className="h-4 w-4" /> School directory
            </Link>
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0A66C2] px-4 text-sm font-semibold text-white transition hover:bg-[#0952a4] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Updating" : "Refresh"}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border border-border bg-surface px-4 py-3 text-xs text-muted">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2 font-semibold text-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Aggregate data only
          </span>
          <span>Feature usage is not tracked here</span>
        </div>
        <span aria-live="polite">{lastUpdated ? `Last updated ${lastUpdated.toLocaleTimeString()}` : "Waiting for data"}</span>
      </div>

      <section aria-label="School insights summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Schools in view"
          value={loading && !data ? "—" : totalSchools}
          detail="Matching current filters"
          icon={Building2}
          accent="bg-brand/10 text-brand"
        />
        <MetricCard
          label="Admissions enabled"
          value={configuration?.admissionsEnabled ?? "—"}
          detail={`${configuration?.admissionsAvailable ?? "—"} schools have the capability`}
          icon={GraduationCap}
          accent="bg-violet-50 text-violet-700"
        />
        <MetricCard
          label="Financing participation"
          value={configuration?.financingEnabled ?? "—"}
          detail="Schools with participation enabled"
          icon={Landmark}
          accent="bg-amber-50 text-amber-700"
        />
        <MetricCard
          label="Result records"
          value={workflow?.resultRecordCount.toLocaleString() ?? "—"}
          detail={`${workflow?.publishedResultRecordCount.toLocaleString() ?? "—"} published · ${workflow?.assessmentCount.toLocaleString() ?? "—"} assessments`}
          icon={BookOpenCheck}
          accent="bg-sky-50 text-sky-700"
        />
      </section>

      <section aria-labelledby="school-community-heading" className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="school-community-heading" className="text-lg font-semibold text-foreground">School community and footprint</h2>
            <p className="text-sm text-muted">Counts across schools matching the current filters. Staff figures include active accounts only.</p>
          </div>
          <span className="text-xs text-muted">{totalSchools.toLocaleString()} matching schools</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <CommunityMetric label="Active students" value={community?.activePupils.toLocaleString() ?? "—"} detail={`${community?.pupils.toLocaleString() ?? "—"} enrolled in total`} icon={GraduationCap} accent="bg-violet-50 text-violet-700" />
          <CommunityMetric label="Teachers" value={community?.teachers.toLocaleString() ?? "—"} detail="Active teacher accounts" icon={Users} accent="bg-sky-50 text-sky-700" />
          <CommunityMetric label="Bursars" value={community?.bursars.toLocaleString() ?? "—"} detail="Active bursar accounts" icon={Landmark} accent="bg-amber-50 text-amber-700" />
          <CommunityMetric label="Other staff" value={community?.staff.toLocaleString() ?? "—"} detail="Active staff accounts" icon={BriefcaseBusiness} accent="bg-emerald-50 text-emerald-700" />
          <CommunityMetric label="School admins" value={community?.schoolAdmins.toLocaleString() ?? "—"} detail="Active school admin accounts" icon={ShieldCheck} accent="bg-brand/10 text-brand" />
          <CommunityMetric label="Classes" value={community?.classes.toLocaleString() ?? "—"} detail="Configured classes" icon={Building2} accent="bg-slate-100 text-slate-700" />
          <CommunityMetric label="Subjects" value={community?.subjects.toLocaleString() ?? "—"} detail="Configured subjects" icon={LibraryBig} accent="bg-indigo-50 text-indigo-700" />
          <CommunityMetric label="Guardians" value={community?.guardians.toLocaleString() ?? "—"} detail="Registered guardians" icon={Users} accent="bg-rose-50 text-rose-700" />
          <CommunityMetric label="Assessments" value={community?.assessments.toLocaleString() ?? "—"} detail="Created assessments" icon={BookOpen} accent="bg-cyan-50 text-cyan-700" />
          <CommunityMetric label="Academic years" value={community?.academicYears.toLocaleString() ?? "—"} detail="Configured school years" icon={CalendarRange} accent="bg-orange-50 text-orange-700" />
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <section className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand/15 bg-brand/5 text-brand">
              <Settings2 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold text-foreground">Saved configuration</h2>
              <p className="mt-1 text-sm leading-5 text-muted">Configuration settings, not feature usage.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            <div className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
              <span className="text-sm text-foreground">School website enabled</span>
              <strong className="text-sm text-foreground">{configuration?.websiteEnabled ?? "—"} <span className="font-normal text-muted">/ {totalSchools}</span></strong>
            </div>
            <div className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
              <span className="text-sm text-foreground">Admissions available</span>
              <strong className="text-sm text-foreground">{configuration?.admissionsAvailable ?? "—"} <span className="font-normal text-muted">/ {totalSchools}</span></strong>
            </div>
            <div className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
              <span className="text-sm text-foreground">Admissions enabled</span>
              <strong className="text-sm text-foreground">{configuration?.admissionsEnabled ?? "—"} <span className="font-normal text-muted">/ {totalSchools}</span></strong>
            </div>
            <div className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-3">
              <span className="text-sm text-foreground">Financing participation enabled</span>
              <strong className="text-sm text-foreground">{configuration?.financingEnabled ?? "—"} <span className="font-normal text-muted">/ {totalSchools}</span></strong>
            </div>
          </div>
          <div className="mt-5 border-t border-border pt-4">
            <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-muted">
              <Globe2 className="h-3.5 w-3.5" /> Phases in use
            </p>
            <p className="mb-3 text-xs text-muted">Based on phases assigned to each school’s classes.</p>
            <div className="flex flex-wrap gap-2">
              {(data?.summary.phaseCounts ?? []).map(({ phase, count }) => (
                <span key={phase} className="border border-brand/15 bg-brand/5 px-3 py-1.5 text-xs font-semibold text-brand">
                  {statusLabel(phase)} <strong className="ml-1">{count} schools</strong>
                </span>
              ))}
              {data?.summary.phaseCounts.length === 0 ? <span className="text-sm text-muted">No class phases are in use for these schools.</span> : null}
            </div>
          </div>
        </section>

        <section className="border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-sky-200 bg-sky-50 text-sky-700">
                <BookOpenCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-semibold text-foreground">Academic workflow</h2>
                <p className="mt-1 text-sm leading-5 text-muted">Assessment progress and saved result records aggregated across matching schools.</p>
              </div>
            </div>
            <span className="border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground">
              {workflow?.assessmentCount.toLocaleString() ?? "—"} assessments
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="border border-border bg-background px-3 py-2 text-foreground">
              <strong>{workflow?.resultRecordCount.toLocaleString() ?? "—"}</strong> result records
            </span>
            <span className="border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800">
              <strong>{workflow?.publishedResultRecordCount.toLocaleString() ?? "—"}</strong> published records
            </span>
          </div>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[.13em] text-muted">Assessments by workflow status</p>
          <div className="mt-5">
            <WorkflowList metrics={workflow?.statuses ?? []} />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
            <span>Latest published result record: {formatDate(workflow?.latestPublishedAt ?? null)}</span>
            <span>No pupil marks or individual records shown</span>
          </div>
        </section>
      </div>

      <section className="overflow-hidden border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-5 sm:p-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-brand">
                <SlidersHorizontal className="h-3.5 w-3.5" /> School directory insights
              </div>
              <h2 className="mt-2 text-xl font-semibold text-foreground">School configuration</h2>
              <p className="mt-1 text-sm text-muted">Review saved settings and aggregate workflow status. Select a school to open its profile.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {hasFilters ? (
                <button type="button" onClick={clearFilters} className="h-10 px-3 text-sm font-semibold text-muted transition hover:text-brand">
                  Clear filters
                </button>
              ) : null}
              <span className="text-xs text-muted" aria-live="polite">
                {loading ? "Updating results…" : `${data?.pagination.total ?? 0} schools`}
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-[minmax(220px,1fr)_auto_auto]">
            <label className="flex h-11 min-w-0 items-center gap-2 border border-border bg-background px-3 transition focus-within:border-brand">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                type="search"
                value={searchInput}
                onChange={(event) => { setFilterLoading(); setSearchInput(event.target.value); }}
                placeholder="Search schools by name or city"
                aria-label="Search schools by name or city"
                className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              />
            </label>
            <form
              className="flex h-11 gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                setFilterLoading();
                applyCountry();
              }}
            >
              <label className="sr-only" htmlFor="school-insights-country">Country code</label>
              <input
                id="school-insights-country"
                value={countryInput}
                onChange={(event) => setCountryInput(event.target.value.slice(0, 2))}
                placeholder="Country code"
                maxLength={2}
                autoCapitalize="characters"
                className="h-11 w-32 border border-border bg-background px-3 text-sm uppercase text-foreground outline-none transition placeholder:normal-case focus:border-brand"
              />
              <button type="submit" className="inline-flex items-center gap-2 border border-border bg-background px-3 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand">
                <Globe2 className="h-4 w-4" /> Apply
              </button>
            </form>
            <label className="relative">
              <span className="sr-only">Filter by school status</span>
              <select
                value={status}
                onChange={(event) => { setFilterLoading(); setStatus(event.target.value); setPage(1); }}
                aria-label="Filter by school status"
                className="h-11 w-full min-w-40 appearance-none border border-border bg-background px-3 pr-9 text-sm text-foreground outline-none transition focus:border-brand"
              >
                <option value="ALL">All statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="TRIAL">Trial</option>
                <option value="PENDING">Pending</option>
                <option value="SUSPENDED">Suspended</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
              <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 rotate-90 text-muted" />
            </label>
          </div>
          {country ? (
            <p className="mt-3 text-xs text-muted">Country filter: <strong className="text-foreground">{country}</strong></p>
          ) : null}
        </div>

        {error ? (
          <div role="alert" className="m-4 flex flex-col gap-3 border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 sm:flex-row sm:items-center sm:justify-between">
            <span>{error}</span>
            <button type="button" onClick={refresh} className="shrink-0 font-semibold underline">Try again</button>
          </div>
        ) : null}

        {loading && !data ? (
          <div className="space-y-3 p-5" aria-label="Loading school insights">
            {[0, 1, 2].map((item) => <div key={item} className="h-28 animate-pulse border border-border bg-background" />)}
          </div>
        ) : data?.schools.length ? (
          <div className={`space-y-3 p-4 transition-opacity sm:p-5 ${loading ? "opacity-60" : ""}`}>
            {data.schools.map((school) => <SchoolCard key={school.id} school={school} />)}
          </div>
        ) : !error ? (
          <div className="px-5 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center border border-border bg-background text-muted">
              <Search className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">No matching schools</h3>
            <p className="mt-1 text-sm text-muted">Try adjusting your search or filters to see more results.</p>
            {hasFilters ? (
              <button type="button" onClick={clearFilters} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                Clear all filters <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-border bg-background/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs text-muted">
            {data?.pagination.total
              ? `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, data.pagination.total)} of ${data.pagination.total} schools`
              : "No schools to display"}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { setFilterLoading(); setPage((current) => Math.max(1, current - 1)); }}
              disabled={page <= 1 || loading}
              aria-label="Previous page"
              className="inline-flex h-9 items-center gap-1 border border-border bg-surface px-3 text-sm font-medium text-foreground transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <span className="min-w-20 text-center text-xs text-muted">
              Page {data?.pagination.page ?? page} of {Math.max(1, data?.pagination.pages ?? 1)}
            </span>
            <button
              type="button"
              onClick={() => { setFilterLoading(); setPage((current) => current + 1); }}
              disabled={loading || page >= (data?.pagination.pages ?? 1)}
              aria-label="Next page"
              className="inline-flex h-9 items-center gap-1 border border-border bg-surface px-3 text-sm font-medium text-foreground transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

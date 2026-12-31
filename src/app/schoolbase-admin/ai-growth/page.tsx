"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Check,
  Clipboard,
  Lightbulb,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Users,
} from "lucide-react";

type UsageSummary = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
  estimatedCostUsd: number;
  openAiRequests: number;
  mockRequests: number;
  unavailableRecords: number;
};

type AiStatus = {
  enabled: boolean;
  enabledByEnvironment: boolean;
  provider: "mock" | "openai";
  model: string;
  apiKeyConfigured: boolean;
  limits: {
    dailyRequestLimit: number;
    monthlySpendLimitUsd: number;
    maxOutputTokens: number;
  };
  usage: { today: UsageSummary; month: UsageSummary };
};

type AiSchool = {
  id: string;
  name: string;
  country: string;
  status: string;
  plan: string;
  createdAt: string;
  trialEndsAt: string | null;
  subscriptionExpiresAt: string | null;
  paymentVerified: boolean;
  lastSeenAt: string | null;
  onboardingProgress: number | null;
  counts: {
    students: number;
    staff: number;
    feeSchedules: number;
    assessments: number;
    publishedResults: number;
  };
  priority: "HIGH" | "MEDIUM" | "LOW" | "INSUFFICIENT_DATA";
  reasons: string[];
};

type AiOverview = {
  generatedAt: string;
  totals: {
    registered: number;
    trial: number;
    active: number;
    suspended: number;
    cancelled: number;
    activeNonFreePlan: number;
    confirmedPaidActive: number;
    trialExpiringIn14Days: number;
    incompleteSetup: number;
    schoolsWithoutFeeSchedules: number;
    schoolsWithoutPublishedResults: number;
    schoolsWithoutStudents: number;
    withoutRecordedActivity: number;
    withoutRecentActivity: number;
  };
  schools: AiSchool[];
};

type Section = "assistant" | "schools" | "engagement" | "followups" | "marketing" | "usage";
type FollowupKind = "whatsapp" | "email" | "onboarding" | "renewal";
type Draft = { subject: string | null; body: string; schoolName: string; reasons: string[] };
type ConversionActivity = {
  id: string;
  schoolId: string | null;
  schoolName: string;
  activity: string;
  note: string;
  summary: string | null;
  administrator: string;
  createdAt: string;
};

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  const response = await fetch(`/schoolbase-admin/api/ai-growth${path}`, {
    credentials: "include",
    cache: "no-store",
    ...init,
    headers,
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error || `Request failed with HTTP ${response.status}.`);
  }
  return body as T;
}

function formatDate(value: string | null) {
  if (!value) return "Not recorded";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not recorded"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function priorityStyle(priority: AiSchool["priority"]) {
  if (priority === "HIGH") return "border-rose-200 bg-rose-50 text-rose-800";
  if (priority === "MEDIUM") return "border-amber-200 bg-amber-50 text-amber-800";
  if (priority === "LOW") return "border-emerald-200 bg-emerald-50 text-emerald-800";
  return "border-border bg-background text-muted";
}

function StatCard({ label, value, detail }: { label: string; value: number | string; detail: string }) {
  return (
    <article className="border border-border bg-surface p-4">
      <p className="text-xs font-bold uppercase tracking-[.12em] text-muted">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
    </article>
  );
}

export default function AiGrowthPage() {
  const [status, setStatus] = useState<AiStatus | null>(null);
  const [overview, setOverview] = useState<AiOverview | null>(null);
  const [section, setSection] = useState<Section>("assistant");
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [problem, setProblem] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [query, setQuery] = useState("");
  const [schoolStatus, setSchoolStatus] = useState("ALL");
  const [priority, setPriority] = useState("ALL");
  const [plan, setPlan] = useState("ALL");
  const [activity, setActivity] = useState("ALL");
  const [onboarding, setOnboarding] = useState("ALL");
  const [workflowSignal, setWorkflowSignal] = useState("ALL");
  const [createdAfter, setCreatedAfter] = useState("");
  const [createdBefore, setCreatedBefore] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [marketingPrompt, setMarketingPrompt] = useState("");
  const [marketingDraft, setMarketingDraft] = useState("");
  const [selectedSchoolId, setSelectedSchoolId] = useState("");
  const [followupKind, setFollowupKind] = useState<FollowupKind>("whatsapp");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState(false);
  const [conversionSchoolId, setConversionSchoolId] = useState("");
  const [conversionOutcome, setConversionOutcome] = useState("CONTACTED");
  const [conversionNote, setConversionNote] = useState("");
  const [conversionHistory, setConversionHistory] = useState<ConversionActivity[]>([]);

  const loadStatus = useCallback(async () => {
    try {
      const next = await requestJson<AiStatus>("/status");
      setStatus(next);
      setProblem("");
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not load AI status.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    requestJson<AiStatus>("/status")
      .then((next) => {
        if (active) {
          setStatus(next);
          setProblem("");
        }
      })
      .catch((error: unknown) => {
        if (active) setProblem(error instanceof Error ? error.message : "Could not load AI status.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [refreshKey]);

  useEffect(() => {
    if (section !== "followups") return;
    let active = true;
    requestJson<{ activities: ConversionActivity[] }>("/conversion-activity")
      .then((result) => { if (active) setConversionHistory(result.activities); })
      .catch((error: unknown) => {
        if (active) setProblem(error instanceof Error ? error.message : "Could not load conversion history.");
      });
    return () => { active = false; };
  }, [section, refreshKey]);

  useEffect(() => {
    if (!status?.enabled) return;
    const params = new URLSearchParams({
      status: schoolStatus,
      priority,
      plan,
      activity,
      onboarding,
      workflowSignal,
      createdAfter,
      createdBefore,
      q: query.trim(),
    });
    let active = true;
    requestJson<AiOverview>(`/overview?${params.toString()}`)
      .then((next) => {
        if (active) {
          setOverview(next);
          setProblem("");
        }
      })
      .catch((error: unknown) => {
        if (active) setProblem(error instanceof Error ? error.message : "Could not load school conversion intelligence.");
      })
    return () => { active = false; };
  }, [status?.enabled, schoolStatus, priority, plan, activity, onboarding, workflowSignal, createdAfter, createdBefore, query, refreshKey]);

  const visibleOverview = status?.enabled ? overview : null;
  const schools = visibleOverview?.schools ?? [];
  const followupSchools = schools.filter((school) => school.priority === "HIGH" || school.priority === "MEDIUM");
  const overviewTime = visibleOverview ? Date.parse(visibleOverview.generatedAt) : 0;
  const recentActivityCount = schools.filter((school) => school.lastSeenAt
    && overviewTime - Date.parse(school.lastSeenAt) >= 0
    && overviewTime - Date.parse(school.lastSeenAt) <= 30 * 24 * 60 * 60 * 1_000).length;
  const staleActivityCount = schools.filter((school) => school.lastSeenAt
    && overviewTime - Date.parse(school.lastSeenAt) > 30 * 24 * 60 * 60 * 1_000).length;
  const missingActivityCount = schools.filter((school) => !school.lastSeenAt).length;
  async function toggleAi() {
    if (!status?.enabledByEnvironment) return;
    setBusy("toggle");
    setProblem("");
    setNotice("");
    try {
      await requestJson("/settings", {
        method: "PATCH",
        body: JSON.stringify({ enabled: !status.enabled }),
      });
      if (status.enabled) setOverview(null);
      setNotice(`AI Growth Centre ${status.enabled ? "disabled" : "enabled"} for platform administrators.`);
      await loadStatus();
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not change the AI setting.");
    } finally {
      setBusy("");
    }
  }

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question.trim()) return;
    setBusy("assistant");
    setProblem("");
    setAnswer("");
    try {
      const result = await requestJson<{ answer: string }>("/assistant", {
        method: "POST",
        body: JSON.stringify({ prompt: question.trim() }),
      });
      setAnswer(result.answer);
      void loadStatus();
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "The assistant could not answer.");
    } finally {
      setBusy("");
    }
  }

  async function submitMarketing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!marketingPrompt.trim()) return;
    setBusy("marketing");
    setProblem("");
    try {
      const result = await requestJson<{ draft: string }>("/marketing", {
        method: "POST",
        body: JSON.stringify({ prompt: marketingPrompt.trim() }),
      });
      setMarketingDraft(result.draft);
      void loadStatus();
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not create the marketing draft.");
    } finally {
      setBusy("");
    }
  }

  async function createFollowup(schoolId = selectedSchoolId, kind = followupKind) {
    if (!schoolId) {
      setProblem("Choose a school before preparing a follow-up draft.");
      return;
    }
    setBusy("followup");
    setProblem("");
    setDraft(null);
    try {
      const result = await requestJson<Draft>("/followup-draft", {
        method: "POST",
        body: JSON.stringify({ schoolId, kind }),
      });
      setDraft(result);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not prepare the follow-up draft.");
    } finally {
      setBusy("");
    }
  }

  async function recordConversionActivity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!conversionSchoolId) {
      setProblem("Choose a school before recording a conversion activity.");
      return;
    }
    setBusy("conversion");
    setProblem("");
    try {
      await requestJson("/conversion-activity", {
        method: "POST",
        body: JSON.stringify({
          schoolId: conversionSchoolId,
          activity: conversionOutcome,
          note: conversionNote.trim(),
        }),
      });
      setConversionNote("");
      setNotice("Conversion activity recorded. No message was sent.");
      const result = await requestJson<{ activities: ConversionActivity[] }>("/conversion-activity");
      setConversionHistory(result.activities);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not record the conversion activity.");
    } finally {
      setBusy("");
    }
  }

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
      setProblem("");
    } catch {
      setProblem("Clipboard access was blocked. Select and copy the draft manually.");
    }
  }

  const tabs: Array<{ id: Section; label: string; icon: typeof Sparkles }> = [
    { id: "assistant", label: "Business Assistant", icon: Sparkles },
    { id: "schools", label: "Conversion Intelligence", icon: Users },
    { id: "engagement", label: "Engagement Analysis", icon: Activity },
    { id: "followups", label: "Follow-up Recommendations", icon: MessageCircle },
    { id: "marketing", label: "Marketing Assistant", icon: Send },
    { id: "usage", label: "Usage & Controls", icon: Activity },
  ];

  return (
    <main className="min-h-screen bg-background px-3 py-5 text-foreground sm:px-8 sm:py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col justify-between gap-5 border border-border bg-surface p-5 sm:p-7 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-brand">
              <Sparkles className="h-4 w-4" /> Internal platform tool
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">AI Growth Centre</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Turn SchoolBase records into practical activation and conversion follow-ups. Drafts stay editable and are never sent automatically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`border px-3 py-2 text-xs font-bold uppercase tracking-wide ${status?.enabled ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-border bg-background text-muted"}`}>
              {status?.enabled ? "AI enabled" : "AI disabled"}
            </span>
            <button
              type="button"
              onClick={() => void toggleAi()}
              disabled={!status?.enabledByEnvironment || busy === "toggle"}
              className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
              title={!status?.enabledByEnvironment ? "Enable PLATFORM_ADMIN_AI_ENABLED in the backend environment first." : "Immediately disable or enable AI requests"}
            >
              {busy === "toggle" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : status?.enabled ? <ToggleRight className="h-5 w-5 text-emerald-700" /> : <ToggleLeft className="h-5 w-5" />}
              {status?.enabled ? "Turn off" : "Turn on"}
            </button>
            <button
              type="button"
              onClick={() => setRefreshKey((value) => value + 1)}
              className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 text-sm font-semibold"
            >
              <RefreshCw className="h-4 w-4" /> Refresh
            </button>
          </div>
        </header>

        {problem && <div role="alert" className="border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">{problem}</div>}
        {notice && <div role="status" className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{notice}</div>}

        {status && !status.enabledByEnvironment && (
          <div className="flex items-start gap-3 border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
            <p>AI requests are blocked until <code>PLATFORM_ADMIN_AI_ENABLED=true</code> is set in the backend environment. The dashboard remains read-only and no AI provider calls can run.</p>
          </div>
        )}
        {status?.enabledByEnvironment && !status.enabled && (
          <div className="flex items-start gap-3 border border-border bg-surface p-4 text-sm text-muted">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <p>AI is disabled at runtime. Turn it on above to load conversion intelligence and generate drafts. Usage history remains available.</p>
          </div>
        )}
        {status?.enabled && status.provider === "mock" && (
          <div className="border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
            Mock provider is active. Responses are sample/development output, not production advice. School records below are live database results.
          </div>
        )}

        {visibleOverview && (
          <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
            <StatCard label="Registered schools" value={visibleOverview.totals.registered} detail="School records in the current database" />
            <StatCard label="On trial" value={visibleOverview.totals.trial} detail={`${visibleOverview.totals.trialExpiringIn14Days} recorded to end within 14 days`} />
            <StatCard label="Confirmed paid" value={visibleOverview.totals.confirmedPaidActive} detail="Payment record matches the current active subscription period" />
            <StatCard label="Active non-free plan" value={visibleOverview.totals.activeNonFreePlan} detail="Plan and expiry are recorded; payment may still need verification" />
            <StatCard label="Incomplete setup" value={visibleOverview.totals.incompleteSetup} detail={`${visibleOverview.totals.withoutRecordedActivity} have no last-seen timestamp`} />
            <StatCard label="No published results" value={visibleOverview.totals.schoolsWithoutPublishedResults} detail="No published result sheets in the recorded school data" />
          </section>
        )}

        <nav aria-label="AI Growth Centre sections" className="flex gap-1 overflow-x-auto border-b border-border">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              aria-current={section === id ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${section === id ? "border-brand text-brand" : "border-transparent text-muted hover:text-foreground"}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>

        {section === "assistant" && (
          <section className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(270px,.8fr)]">
            <article className="border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-brand" /><h2 className="text-xl font-semibold">Ask about platform growth</h2></div>
              <p className="mt-2 text-sm leading-6 text-muted">Answers use aggregate, verified SchoolBase records. Open Conversion Intelligence for school names and their evidence. Do not paste passwords, payment details or personal student/staff information.</p>
              <form onSubmit={submitQuestion} className="mt-5 space-y-3">
                <textarea
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  maxLength={2000}
                  rows={4}
                  placeholder="What should I focus on this week to improve school activation?"
                  className="w-full border border-border bg-background p-3 text-sm outline-none focus:border-brand"
                />
                <button type="submit" disabled={!status?.enabled || busy === "assistant" || !question.trim()} className="inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                  {busy === "assistant" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />} Ask assistant
                </button>
              </form>
              {answer && <div className="mt-5 whitespace-pre-wrap border border-border bg-background p-4 text-sm leading-6">{answer}</div>}
            </article>
            <aside className="border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2"><Lightbulb className="h-5 w-5 text-amber-600" /><h2 className="text-lg font-semibold">Useful prompts</h2></div>
              <div className="mt-4 space-y-2">
                {[
                  "How many schools are on trial and how many trials end in the next 14 days?",
                  "How many active subscriptions have matching confirmed payment records?",
                  "What should I focus on this week to improve activation?",
                  "What evidence should I check before following up with a school?",
                ].map((prompt) => (
                  <button key={prompt} type="button" onClick={() => setQuestion(prompt)} className="block w-full border border-border bg-background p-3 text-left text-sm hover:border-brand/50">
                    {prompt}
                  </button>
                ))}
              </div>
            </aside>
          </section>
        )}

        {section === "engagement" && visibleOverview && (
          <section className="space-y-4">
            <div className="border border-border bg-surface p-5">
              <h2 className="text-xl font-semibold">School engagement analysis</h2>
              <p className="mt-1 text-sm text-muted">Signals are calculated from records in the current filtered school set. Missing timestamps mean activity cannot be confirmed; they do not prove a school is inactive.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <StatCard label="Recorded activity in 30 days" value={recentActivityCount} detail="Schools with a recent last-seen timestamp" />
                <StatCard label="No activity in 30+ days" value={staleActivityCount} detail="A follow-up signal only; no cause is inferred" />
                <StatCard label="No last-seen timestamp" value={missingActivityCount} detail="No activity date available in the filtered school records" />
              </div>
            </div>
            <div className="border border-border bg-surface p-5">
              <h3 className="font-semibold">Recorded SchoolBase usage signals</h3>
              <div className="mt-3 divide-y divide-border">
                {schools.slice(0, 20).map((school) => (
                  <div key={school.id} className="grid gap-2 py-3 text-sm sm:grid-cols-[minmax(180px,1fr)_1.5fr]">
                    <Link href={`/schoolbase-admin/schools/${encodeURIComponent(school.id)}`} className="font-semibold text-brand hover:underline">{school.name}</Link>
                    <p className="text-xs leading-5 text-muted">
                      Last seen {formatDate(school.lastSeenAt)} · {school.counts.students} students · {school.counts.staff} active staff · {school.counts.feeSchedules} fee schedules · {school.counts.assessments} assessments · {school.counts.publishedResults} published result sheets
                    </p>
                  </div>
                ))}
                {!schools.length && <p className="py-5 text-sm text-muted">No schools match the current filters.</p>}
              </div>
            </div>
          </section>
        )}

        {(section === "schools" || section === "followups") && (
          <section className="space-y-4">
            <div className="flex flex-col justify-between gap-3 border border-border bg-surface p-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold">{section === "followups" ? "Recommended follow-ups" : "School conversion intelligence"}</h2>
                <p className="mt-1 text-sm text-muted">{section === "followups" ? "Prioritized schools with recent, observable signals are listed first. Prepare a draft and review it before sending through your normal process." : "Rule-based priorities show recorded evidence, not predicted willingness to pay."}</p>
              </div>
              <span className="text-sm text-muted">{section === "followups" ? followupSchools.length : schools.length} matching school{(section === "followups" ? followupSchools.length : schools.length) === 1 ? "" : "s"}</span>
            </div>
            <div className="grid gap-3 border border-border bg-surface p-4 sm:grid-cols-2 xl:grid-cols-4">
              <label className="relative sm:col-span-2 xl:col-span-1">
                <span className="sr-only">Search school</span><Search className="absolute left-3 top-3 h-4 w-4 text-muted" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search school name" className="w-full border border-border bg-background py-2.5 pl-9 pr-3 text-sm" />
              </label>
              <select value={schoolStatus} onChange={(event) => setSchoolStatus(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by subscription status">
                <option value="ALL">All statuses</option><option value="TRIAL">Trial</option><option value="ACTIVE">Active</option><option value="SUSPENDED">Suspended</option><option value="CANCELLED">Cancelled</option><option value="PENDING">Pending</option>
              </select>
              <select value={priority} onChange={(event) => setPriority(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by priority">
                <option value="ALL">All priorities</option><option value="HIGH">High priority</option><option value="MEDIUM">Medium priority</option><option value="LOW">Low priority</option><option value="INSUFFICIENT_DATA">Insufficient data</option>
              </select>
              <select value={plan} onChange={(event) => setPlan(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by plan">
                <option value="ALL">All plans</option><option value="FREE">Free</option><option value="STARTER">Starter</option><option value="GROWTH">Growth</option><option value="ENTERPRISE">Enterprise</option>
              </select>
              <select value={activity} onChange={(event) => setActivity(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by recorded activity">
                <option value="ALL">All activity</option><option value="RECENT">Activity in last 30 days</option><option value="STALE">No activity in 30+ days</option><option value="NONE">No activity timestamp</option>
              </select>
              <select value={onboarding} onChange={(event) => setOnboarding(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by onboarding status">
                <option value="ALL">All onboarding</option><option value="COMPLETE">Setup complete</option><option value="INCOMPLETE">Setup incomplete</option><option value="NOT_RECORDED">Setup not recorded</option>
              </select>
              <select value={workflowSignal} onChange={(event) => setWorkflowSignal(event.target.value)} className="border border-border bg-background px-3 py-2.5 text-sm" aria-label="Filter by product usage signal">
                <option value="ALL">All usage signals</option><option value="NO_RESULTS">No published results</option><option value="NO_FEES">No fee schedules</option><option value="NO_STUDENTS">No student records</option>
              </select>
              <label className="flex items-center gap-2 text-xs text-muted">Registered after
                <input type="date" value={createdAfter} onChange={(event) => setCreatedAfter(event.target.value)} className="min-w-0 flex-1 border border-border bg-background px-2 py-2 text-sm text-foreground" />
              </label>
              <label className="flex items-center gap-2 text-xs text-muted">Registered before
                <input type="date" value={createdBefore} onChange={(event) => setCreatedBefore(event.target.value)} className="min-w-0 flex-1 border border-border bg-background px-2 py-2 text-sm text-foreground" />
              </label>
            </div>
            {status?.enabled && !visibleOverview && !problem ? (
              <div className="flex items-center gap-2 border border-border bg-surface p-8 text-sm text-muted"><LoaderCircle className="h-4 w-4 animate-spin" /> Loading school evidence…</div>
            ) : !status?.enabled ? (
              <div className="border border-border bg-surface p-8 text-sm text-muted">Enable the AI feature before loading conversion intelligence.</div>
            ) : (
              <div className="overflow-x-auto border border-border bg-surface">
                <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
                  <thead className="bg-background text-xs uppercase tracking-wide text-muted">
                    <tr><th className="p-3">School</th><th className="p-3">Priority & evidence</th><th className="p-3">Subscription</th><th className="p-3">Activity / setup</th><th className="p-3">Usage records</th><th className="p-3">Follow-up</th></tr>
                  </thead>
                  <tbody>
                    {(section === "followups" ? followupSchools : schools).map((school) => (
                      <tr key={school.id} className="border-t border-border align-top">
                        <td className="p-3">
                          <Link href={`/schoolbase-admin/schools/${encodeURIComponent(school.id)}`} className="font-semibold text-brand hover:underline">{school.name} <ArrowUpRight className="inline h-3 w-3" /></Link>
                          <p className="mt-1 text-xs text-muted">{school.country} · registered {formatDate(school.createdAt)}</p>
                        </td>
                        <td className="max-w-sm p-3">
                          <span className={`inline-flex border px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${priorityStyle(school.priority)}`}>{school.priority.replaceAll("_", " ")}</span>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-muted">{school.reasons.slice(0, 4).map((reason) => <li key={reason}>{reason}</li>)}</ul>
                        </td>
                        <td className="p-3">
                          <p className="font-medium">{school.status} · {school.plan}</p>
                          <p className="mt-1 text-xs text-muted">Expires {formatDate(school.subscriptionExpiresAt)}</p>
                          <p className={`mt-1 text-xs ${school.paymentVerified ? "text-emerald-700" : "text-amber-700"}`}>{school.paymentVerified ? "Current payment confirmed" : "Payment not verified for current period"}</p>
                        </td>
                        <td className="p-3 text-xs leading-5">
                          <p>Last seen: {formatDate(school.lastSeenAt)}</p>
                          <p>Setup: {school.onboardingProgress === null ? "Not recorded" : `${school.onboardingProgress}%`}</p>
                          <p>Trial ends: {formatDate(school.trialEndsAt)}</p>
                        </td>
                        <td className="p-3 text-xs leading-5 text-muted">
                          <p>{school.counts.students} students · {school.counts.staff} active staff</p>
                          <p>{school.counts.feeSchedules} fee schedules · {school.counts.assessments} assessments</p>
                          <p>{school.counts.publishedResults} published result sheets</p>
                        </td>
                        <td className="p-3">
                          <div className="flex min-w-40 flex-col gap-2">
                            <select value={selectedSchoolId === school.id ? followupKind : ""} onChange={(event) => { setSelectedSchoolId(school.id); setFollowupKind(event.target.value as FollowupKind); }} className="border border-border bg-background px-2 py-2 text-xs" aria-label={`Follow-up type for ${school.name}`}>
                              <option value="" disabled>Choose draft type</option><option value="whatsapp">WhatsApp check-in</option><option value="email">Email check-in</option><option value="onboarding">Onboarding help</option>{school.plan !== "FREE" && <option value="renewal">Renewal reminder</option>}
                            </select>
                            <button type="button" onClick={() => { const kind = selectedSchoolId === school.id ? followupKind : "whatsapp"; setSelectedSchoolId(school.id); setFollowupKind(kind); void createFollowup(school.id, kind); }} disabled={busy === "followup" || !status?.enabled} className="border border-brand px-2 py-2 text-xs font-semibold text-brand disabled:opacity-50">Prepare editable draft</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {!(section === "followups" ? followupSchools : schools).length && <tr><td colSpan={6} className="p-10 text-center text-sm text-muted">No schools match these filters.</td></tr>}
                  </tbody>
                </table>
              </div>
            )}
            {draft && (
              <article className="space-y-3 border border-brand/30 bg-surface p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div><h3 className="font-semibold">Editable draft for {draft.schoolName}</h3><p className="mt-1 text-xs text-muted">Review every factual statement before sending. This action only creates copy; it does not send anything.</p></div>
                  <button type="button" onClick={() => void copyText(`${draft.subject ? `${draft.subject}\n\n` : ""}${draft.body}`)} className="inline-flex items-center gap-2 border border-border px-3 py-2 text-sm font-medium">{copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}{copied ? "Copied" : "Copy draft"}</button>
                </div>
                {draft.subject !== null && <label className="block text-xs font-semibold">Subject<input value={draft.subject} onChange={(event) => setDraft({ ...draft, subject: event.target.value })} className="mt-1 w-full border border-border bg-background p-3 text-sm font-normal" /></label>}
                <label className="block text-xs font-semibold">Message<textarea value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} rows={8} className="mt-1 w-full border border-border bg-background p-3 text-sm font-normal leading-6" /></label>
                <div className="border-l-2 border-amber-400 pl-3 text-xs leading-5 text-muted"><strong className="text-foreground">Evidence:</strong> {draft.reasons.join(" ")}</div>
              </article>
            )}
            {section === "followups" && (
              <div className="grid gap-4 lg:grid-cols-2">
                <form onSubmit={recordConversionActivity} className="space-y-3 border border-border bg-surface p-5">
                  <h3 className="font-semibold">Track a conversion activity</h3>
                  <p className="text-xs leading-5 text-muted">Record only what actually happened. This creates a platform audit entry and does not contact the school.</p>
                  <label className="block text-xs font-semibold">School
                    <select value={conversionSchoolId} onChange={(event) => setConversionSchoolId(event.target.value)} required className="mt-1 w-full border border-border bg-background px-3 py-2.5 text-sm font-normal">
                      <option value="">Choose a school</option>{schools.map((school) => <option key={school.id} value={school.id}>{school.name}</option>)}
                    </select>
                  </label>
                  <label className="block text-xs font-semibold">Verified outcome
                    <select value={conversionOutcome} onChange={(event) => setConversionOutcome(event.target.value)} className="mt-1 w-full border border-border bg-background px-3 py-2.5 text-sm font-normal">
                      <option value="CONTACTED">Contacted manually</option><option value="REPLIED">School replied</option><option value="FOLLOW_UP_NEEDED">Follow-up needed</option><option value="NOT_INTERESTED">Not interested</option><option value="CONVERTED">Converted (payment/subscription verified)</option>
                    </select>
                  </label>
                  <label className="block text-xs font-semibold">Optional factual note
                    <textarea value={conversionNote} onChange={(event) => setConversionNote(event.target.value)} maxLength={500} rows={3} placeholder="Record only relevant, non-sensitive context." className="mt-1 w-full border border-border bg-background p-3 text-sm font-normal" />
                  </label>
                  <button type="submit" disabled={busy === "conversion"} className="inline-flex items-center gap-2 border border-brand px-4 py-2.5 text-sm font-semibold text-brand disabled:opacity-50">
                    {busy === "conversion" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Save activity
                  </button>
                </form>
                <article className="border border-border bg-surface p-5">
                  <h3 className="font-semibold">Recent conversion history</h3>
                  <div className="mt-3 max-h-[30rem] divide-y divide-border overflow-y-auto">
                    {conversionHistory.map((item) => (
                      <div key={item.id} className="py-3">
                        <p className="text-sm font-semibold">{item.schoolName} · {item.activity.replaceAll("_", " ").toLowerCase()}</p>
                        {item.note && <p className="mt-1 text-xs leading-5 text-muted">{item.note}</p>}
                        <p className="mt-1 text-[11px] text-muted">{formatDate(item.createdAt)} · {item.administrator}</p>
                      </div>
                    ))}
                    {!conversionHistory.length && <p className="py-5 text-sm text-muted">No conversion activities have been recorded yet.</p>}
                  </div>
                </article>
              </div>
            )}
          </section>
        )}

        {section === "marketing" && (
          <section className="grid gap-5 lg:grid-cols-2">
            <article className="border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2"><Send className="h-5 w-5 text-brand" /><h2 className="text-xl font-semibold">Marketing draft assistant</h2></div>
              <p className="mt-2 text-sm leading-6 text-muted">Ask for a WhatsApp message, email, social post, feature announcement or campaign idea. Verify pricing, features and claims against approved materials.</p>
              <form onSubmit={submitMarketing} className="mt-5 space-y-3">
                <textarea value={marketingPrompt} onChange={(event) => setMarketingPrompt(event.target.value)} maxLength={2000} rows={5} placeholder="Draft a concise back-to-school email for existing schools, focusing on preparing next term." className="w-full border border-border bg-background p-3 text-sm" />
                <button type="submit" disabled={!status?.enabled || busy === "marketing" || !marketingPrompt.trim()} className="inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                  {busy === "marketing" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Generate draft
                </button>
              </form>
            </article>
            <article className="border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-semibold">Review and edit</h2><p className="mt-1 text-xs text-muted">No campaign, WhatsApp, email or notification integration is called.</p></div>{marketingDraft && <button type="button" onClick={() => void copyText(marketingDraft)} className="inline-flex items-center gap-2 border border-border px-3 py-2 text-xs font-semibold">{copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}Copy</button>}</div>
              <textarea value={marketingDraft} onChange={(event) => setMarketingDraft(event.target.value)} placeholder="Your generated draft will appear here." rows={13} className="mt-4 w-full border border-border bg-background p-3 text-sm leading-6" />
            </article>
          </section>
        )}

        {section === "usage" && status && (
          <section className="space-y-4">
            <div className="border border-border bg-surface p-5">
              <div className="flex items-center gap-2"><Activity className="h-5 w-5 text-brand" /><h2 className="text-xl font-semibold">AI usage and runtime controls</h2></div>
              <p className="mt-2 text-sm leading-6 text-muted">Provider: <strong className="text-foreground">{status.provider}</strong> · Model: <strong className="text-foreground">{status.model}</strong> · API key {status.apiKeyConfigured ? "configured" : "not configured"}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {([
                ["Today", status.usage.today, status.limits.dailyRequestLimit, "requests"],
                ["This month", status.usage.month, status.limits.monthlySpendLimitUsd, "USD spend limit"],
              ] as const).map(([label, summary, limit, limitLabel]) => (
                <article key={label} className="border border-border bg-surface p-5">
                  <h3 className="font-semibold">{label}</h3>
                  <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div><dt className="text-xs text-muted">Requests</dt><dd className="mt-1 text-xl font-semibold">{summary.requests}{label === "Today" ? ` / ${limit}` : ""}</dd></div>
                    <div><dt className="text-xs text-muted">Estimated cost</dt><dd className="mt-1 text-xl font-semibold">${summary.estimatedCostUsd.toFixed(4)}{label === "This month" ? ` / $${limit.toFixed(2)}` : ""}</dd></div>
                    <div><dt className="text-xs text-muted">Input / output tokens</dt><dd className="mt-1 font-medium">{summary.inputTokens.toLocaleString()} / {summary.outputTokens.toLocaleString()}</dd></div>
                    <div><dt className="text-xs text-muted">Provider requests</dt><dd className="mt-1 font-medium">{summary.openAiRequests} OpenAI · {summary.mockRequests} mock</dd></div>
                  </dl>
                  <p className="mt-4 text-xs text-muted">Configured {limitLabel}: {label === "Today" ? limit : `$${limit.toFixed(2)}`}. Estimated cost uses configured token rates.</p>
                </article>
              ))}
            </div>
            <div className="flex items-start gap-3 border border-border bg-surface p-4 text-sm leading-6 text-muted">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              Runtime toggle is stored in platform settings and can immediately turn off AI requests. The backend environment flag remains the upper-level enable gate.
            </div>
          </section>
        )}

        <footer className="flex flex-col justify-between gap-2 border-t border-border pt-4 text-xs text-muted sm:flex-row sm:items-center">
          <span>{status?.enabled ? `Using ${status.provider} · ${status.model}` : "AI features currently disabled"}</span>
          <span>{visibleOverview ? `School records refreshed ${formatDate(visibleOverview.generatedAt)}` : loading ? "Loading status…" : "No school data loaded"}</span>
          {(section === "schools" || section === "followups" || section === "engagement") && <Link href="/schoolbase-admin/schools" className="inline-flex items-center gap-1 font-semibold text-brand">Open schools <ArrowUpRight className="h-3 w-3" /></Link>}
        </footer>
      </div>
    </main>
  );
}

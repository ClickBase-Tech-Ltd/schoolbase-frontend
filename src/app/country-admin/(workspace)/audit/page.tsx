"use client";

import { useEffect, useState } from "react";
import { Activity, ChevronLeft, ChevronRight, RefreshCw, Search } from "lucide-react";

type AuditLog = {
  id: string;
  event: string;
  action: string | null;
  outcome: string | null;
  category: string | null;
  resourceType: string | null;
  resourceId: string | null;
  summary: string;
  actorRole: string | null;
  details: unknown;
  createdAt: string;
  school: { id: string; name: string; country: string } | null;
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function humanize(value: string | null) {
  return value ? value.replaceAll("_", " ").toLowerCase().replace(/^\w/, (character) => character.toUpperCase()) : "Unknown";
}

export default function CountryAuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [schools, setSchools] = useState<Array<{ id: string; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [outcome, setOutcome] = useState("ALL");
  const [schoolId, setSchoolId] = useState("ALL");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let current = true;
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (submittedSearch) params.set("search", submittedSearch);
    if (category !== "ALL") params.set("category", category);
    if (outcome !== "ALL") params.set("outcome", outcome);
    if (schoolId !== "ALL") params.set("schoolId", schoolId);

    void fetch(`/country-admin/api/audit?${params.toString()}`, { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (!response.ok) throw new Error(body?.error || "Could not load country audit activity.");
        if (!current) return;
        setError(null);
        setLogs(Array.isArray(body?.logs) ? body.logs : []);
        setSchools(Array.isArray(body?.schools) ? body.schools : []);
        setPages(Number(body?.pagination?.pages || 1));
        setTotal(Number(body?.pagination?.total || 0));
      })
      .catch((reason: unknown) => {
        if (current) setError(reason instanceof Error ? reason.message : "Could not load country audit activity.");
      })
      .finally(() => {
        if (current) setLoading(false);
      });

    return () => {
      current = false;
    };
  }, [category, outcome, page, refreshKey, schoolId, submittedSearch]);

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8">
      <header className="border border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-brand">Country governance</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">Country audit trail</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Review country-representative activity and assisted school sessions within your assigned country.
        </p>
      </header>

      {error ? <div role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</div> : null}

      <section className="border border-border bg-surface">
        <div className="grid gap-3 border-b border-border p-4 md:grid-cols-4">
          <label className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setLoading(true);
                  setError(null);
                  setSubmittedSearch(search.trim());
                  setRefreshKey((current) => current + 1);
                  setPage(1);
                }
              }}
              placeholder="Search summary, action, school, or resource"
              aria-label="Search country audit activity"
              className="h-10 w-full border border-border bg-background pl-9 pr-3 text-sm"
            />
          </label>
          <select value={category} onChange={(event) => { setLoading(true); setError(null); setCategory(event.target.value); setPage(1); }} aria-label="Audit category" className="h-10 border border-border bg-background px-3 text-sm">
            <option value="ALL">All categories</option>
            <option value="COUNTRY_OPERATIONS">Country operations</option>
            <option value="SUBSCRIPTION">Subscription</option>
            <option value="SUPPORT">Support</option>
            <option value="COMMUNICATION">Communication</option>
            <option value="ACCESS">Access</option>
          </select>
          <select value={outcome} onChange={(event) => { setLoading(true); setError(null); setOutcome(event.target.value); setPage(1); }} aria-label="Audit outcome" className="h-10 border border-border bg-background px-3 text-sm">
            <option value="ALL">All outcomes</option>
            <option value="SUCCESS">Success</option>
            <option value="PENDING">Pending</option>
            <option value="FAILURE">Failure</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <select value={schoolId} onChange={(event) => { setLoading(true); setError(null); setSchoolId(event.target.value); setPage(1); }} aria-label="Filter by school" className="h-10 border border-border bg-background px-3 text-sm md:col-start-3">
            <option value="ALL">All schools</option>
            {schools.map((school) => <option key={school.id} value={school.id}>{school.name}</option>)}
          </select>
          <button type="button" onClick={() => { setLoading(true); setError(null); setRefreshKey((current) => current + 1); }} disabled={loading} className="inline-flex h-10 items-center justify-center gap-2 border border-border bg-background px-4 text-sm font-semibold text-brand disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] text-left text-sm">
            <thead className="border-b border-border bg-background text-xs uppercase text-muted">
              <tr><th className="p-3">Activity</th><th className="p-3">School</th><th className="p-3">Category</th><th className="p-3">Outcome</th><th className="p-3">Date</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="p-10 text-center text-muted">Loading country audit activity…</td></tr>
              ) : logs.length ? logs.map((log) => (
                <tr key={log.id} className="border-t border-border align-top">
                  <td className="p-3">
                    <div className="flex gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Activity className="h-4 w-4" /></span>
                      <div>
                        <p className="font-semibold text-foreground">{log.summary}</p>
                        <p className="mt-1 text-xs text-muted">{log.action || humanize(log.event)}</p>
                        {log.resourceId ? <p className="mt-1 text-xs text-muted">Resource: {log.resourceId}</p> : null}
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{log.school?.name || "—"}</td>
                  <td className="p-3"><span className="rounded-full bg-background px-2.5 py-1 text-xs font-semibold">{humanize(log.category)}</span></td>
                  <td className="p-3"><span className="text-xs font-semibold">{humanize(log.outcome)}</span></td>
                  <td className="p-3 whitespace-nowrap text-xs text-muted">{formatDate(log.createdAt)}</td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="p-10 text-center text-muted">No audit activity matches these filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted">
          <span>{total.toLocaleString()} matching events</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => { setLoading(true); setError(null); setPage((current) => Math.max(1, current - 1)); }} disabled={page <= 1 || loading} aria-label="Previous audit page" className="inline-flex h-9 w-9 items-center justify-center border border-border disabled:opacity-50"><ChevronLeft className="h-4 w-4" /></button>
            <span>Page {page} of {pages}</span>
            <button type="button" onClick={() => { setLoading(true); setError(null); setPage((current) => Math.min(pages, current + 1)); }} disabled={page >= pages || loading} aria-label="Next audit page" className="inline-flex h-9 w-9 items-center justify-center border border-border disabled:opacity-50"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
    </main>
  );
}

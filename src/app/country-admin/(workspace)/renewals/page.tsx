"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CalendarClock, CreditCard, Mail, MessageSquareText, Search, X } from "lucide-react";

type RenewalSchool = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  plan: string;
  status: string;
  subscriptionExpiresAt: string;
  daysUntilExpiry: number;
  reminderCooldownActive: boolean;
  manualSubscriptionReminderCooldownUntil: string | null;
  lastManualSubscriptionReminderAt: string | null;
  lastManualSubscriptionReminderOutcome: string | null;
};

type FollowUpEvent = {
  id: string;
  actorName: string;
  changes: Record<string, { from: unknown; to: unknown }> | null;
  note: string | null;
  createdAt: string;
};

type RenewalResponse = {
  schools: RenewalSchool[];
  summary: { expired: number; expiringSoon: number };
  pagination: { page: number; pages: number; total: number };
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function describeHistoryValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "None";
  if (typeof value === "object" && "name" in value) return String(value.name);
  if (typeof value === "string") {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return formatDate(`${value}T00:00:00.000Z`);
    return value.replaceAll("_", " ");
  }
  return String(value);
}

export default function CountryAdminRenewalsPage() {
  const [data, setData] = useState<RenewalResponse | null>(null);
  const [period, setPeriod] = useState("NEEDS_ATTENTION");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [historySchool, setHistorySchool] = useState<{ id: string; name: string } | null>(null);
  const [history, setHistory] = useState<FollowUpEvent[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const loadRenewals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams({ page: String(page), limit: "25", period });
      if (search.trim()) query.set("search", search.trim());
      const response = await fetch(`/country-admin/api/renewals?${query}`, { cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load subscription renewals.");
      setData(body);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load subscription renewals.");
    } finally {
      setLoading(false);
    }
  }, [page, period, search]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadRenewals(); }, 200);
    return () => window.clearTimeout(timer);
  }, [loadRenewals]);

  async function sendReminder(school: RenewalSchool) {
    setSendingId(school.id);
    setError(null);
    setNotice(null);
    try {
      const response = await fetch(`/country-admin/api/renewals/${encodeURIComponent(school.id)}/reminder`, {
        method: "POST",
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not send renewal reminder.");
      setNotice(body.message || "Renewal reminder sent.");
      await loadRenewals();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not send renewal reminder.");
    } finally {
      setSendingId(null);
    }
  }

  async function openHistory(school: RenewalSchool) {
    setHistorySchool({ id: school.id, name: school.name });
    setHistory([]);
    setHistoryError(null);
    setHistoryLoading(true);
    try {
      const response = await fetch(`/country-admin/api/schools/${encodeURIComponent(school.id)}/follow-up`, { cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load follow-up history.");
      setHistory(body.followUp.events);
    } catch (reason) {
      setHistoryError(reason instanceof Error ? reason.message : "Could not load follow-up history.");
    } finally {
      setHistoryLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8">
      <header className="border border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-brand">Country operations</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">Subscription renewals</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Follow up with schools in your assigned country whose paid subscriptions have expired or are expiring soon.
          Plan changes, payment recording, and expiry adjustments remain with platform administrators.
        </p>
      </header>

      {error && <div role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</div>}
      {notice && <div role="status" className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{notice}</div>}

      <section className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "Expired subscriptions", value: data?.summary.expired ?? 0, icon: CreditCard },
          { label: "Expiring in 30 days", value: data?.summary.expiringSoon ?? 0, icon: CalendarClock },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 border border-border bg-surface p-5">
            <span className="rounded-full bg-brand/10 p-3 text-brand"><Icon className="h-5 w-5" /></span>
            <div><p className="text-sm text-muted">{label}</p><p className="text-2xl font-semibold text-foreground">{value}</p></div>
          </div>
        ))}
      </section>

      <section className="border border-border bg-surface">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row">
          <label className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              aria-label="Search renewals"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search schools or contact details"
              className="h-10 w-full border border-border bg-background pl-9 pr-3 text-sm"
            />
          </label>
          <select
            aria-label="Filter renewal period"
            value={period}
            onChange={(event) => { setPeriod(event.target.value); setPage(1); }}
            className="h-10 border border-border bg-background px-3 text-sm"
          >
            <option value="NEEDS_ATTENTION">Expired or expiring soon</option>
            <option value="EXPIRED">Expired</option>
            <option value="NEXT_30_DAYS">Expiring in 30 days</option>
            <option value="ALL">All paid subscriptions</option>
          </select>
        </div>

        {loading ? <p className="p-8 text-sm text-muted">Loading renewals…</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-background text-xs uppercase text-muted">
                <tr>
                  <th className="p-3">School</th>
                  <th className="p-3">Plan</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Expires</th>
                  <th className="p-3">Last reminder attempt</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data?.schools.map((school) => {
                  const days = school.daysUntilExpiry;
                  const cooldownUntil = school.manualSubscriptionReminderCooldownUntil;
                  const inCooldown = school.reminderCooldownActive;
                  return (
                    <tr key={school.id} className="border-t border-border align-top">
                      <td className="p-3">
                        <p className="font-semibold text-foreground">{school.name}</p>
                        {school.email && <a className="mt-1 block text-xs text-brand hover:underline" href={`mailto:${school.email}`}>{school.email}</a>}
                        {school.phone && <a className="mt-1 block text-xs text-muted hover:text-brand" href={`tel:${school.phone}`}>{school.phone}</a>}
                      </td>
                      <td className="p-3">{school.plan}</td>
                      <td className="p-3"><span className="rounded-full bg-background px-2.5 py-1 text-xs font-semibold">{school.status}</span></td>
                      <td className="p-3">
                        <p className={`font-medium ${days < 0 ? "text-red-700" : days <= 7 ? "text-amber-700" : "text-foreground"}`}>{formatDate(school.subscriptionExpiresAt)}</p>
                        <p className="mt-1 text-xs text-muted">{days < 0 ? `Expired ${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} ago` : days === 0 ? "Expires today" : `In ${days} day${days === 1 ? "" : "s"}`}</p>
                      </td>
                      <td className="p-3 text-xs text-muted">
                        {school.lastManualSubscriptionReminderAt ? (
                          <>
                            <p>{formatDate(school.lastManualSubscriptionReminderAt)}</p>
                            <p className="mt-1">{(school.lastManualSubscriptionReminderOutcome || "UNKNOWN").replaceAll("_", " ")}</p>
                          </>
                        ) : "No reminder sent"}
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={sendingId !== null || inCooldown}
                            onClick={() => void sendReminder(school)}
                            className="inline-flex items-center gap-1.5 border border-brand px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand/5 disabled:cursor-not-allowed disabled:opacity-50"
                            title={inCooldown && cooldownUntil ? `Available after ${formatDate(cooldownUntil)}` : undefined}
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {sendingId === school.id ? "Sending…" : inCooldown ? "On cooldown" : "Send reminder"}
                          </button>
                          <button
                            type="button"
                            onClick={() => void openHistory(school)}
                            className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-background"
                          >
                            <MessageSquareText className="h-3.5 w-3.5" />
                            Contact history
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {!data?.schools.length && <tr><td colSpan={6} className="p-8 text-center text-muted">No subscriptions match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-border px-4 py-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{data?.pagination.total ?? 0} subscriptions</span>
          <div className="flex items-center gap-2">
            <button type="button" disabled={page <= 1 || loading} onClick={() => setPage((value) => value - 1)} className="border border-border px-3 py-1.5 disabled:opacity-40">Previous</button>
            <span>Page {data?.pagination.page ?? 1} of {data?.pagination.pages ?? 1}</span>
            <button type="button" disabled={page >= (data?.pagination.pages ?? 1) || loading} onClick={() => setPage((value) => value + 1)} className="border border-border px-3 py-1.5 disabled:opacity-40">Next</button>
          </div>
        </div>
      </section>

      <p className="border border-border bg-background p-4 text-sm leading-6 text-muted">
        A reminder goes to active school administrator email addresses. The system enforces a 24-hour cooldown shared with platform reminders.
        For payment verification or subscription changes, use <Link className="font-semibold text-brand hover:underline" href="/country-admin/messages">Messages &amp; updates</Link> to contact platform administration.
      </p>

      {historySchool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setHistorySchool(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="renewal-history-title" className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-border bg-surface p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-brand">School follow-up</p>
                <h2 id="renewal-history-title" className="mt-1 text-xl font-semibold text-foreground">{historySchool.name}</h2>
              </div>
              <button type="button" onClick={() => setHistorySchool(null)} aria-label="Close contact history" className="rounded p-2 text-muted hover:bg-background hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            {historyError && <p role="alert" className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-800">{historyError}</p>}
            {historyLoading ? <p className="py-8 text-sm text-muted">Loading contact history…</p> : history.length ? (
              <ol className="mt-5 space-y-4">
                {history.map((event) => (
                  <li key={event.id} className="border-l-2 border-brand/30 pl-4">
                    <p className="text-xs text-muted">{formatDate(event.createdAt)} · {event.actorName}</p>
                    {event.note && <p className="mt-1 text-sm leading-6 text-foreground">{event.note}</p>}
                    {event.changes && Object.entries(event.changes).map(([field, change]) => (
                      <p key={field} className="mt-1 text-xs text-muted">{field.replaceAll(/([A-Z])/g, " $1")}: {describeHistoryValue(change.from)} → {describeHistoryValue(change.to)}</p>
                    ))}
                  </li>
                ))}
              </ol>
            ) : !historyError && <p className="py-8 text-center text-sm text-muted">No contact history has been recorded yet.</p>}
          </section>
        </div>
      )}
    </main>
  );
}

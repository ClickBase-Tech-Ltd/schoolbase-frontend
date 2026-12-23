"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Inbox,
  MessageCircle,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";

type SupportRequest = {
  id: string;
  subject: string;
  status: string;
  priority: string;
  requesterName: string | null;
  requesterEmail: string | null;
  lastMessageAt: string;
  school: { id: string; name: string; email?: string | null };
  assignedCountryRep: { id: string; name: string } | null;
  latestMessage?: { body: string; senderRole: string } | null;
};

type SupportDetail = SupportRequest & {
  createdAt: string;
  messages: Array<{
    id: string;
    senderRole: string;
    senderName: string;
    body: string;
    createdAt: string;
  }>;
};

type SupportSummary = {
  total: number;
  open: number;
  waiting: number;
  urgent: number;
};

const PAGE_SIZE = 25;

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Time unavailable";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function statusTone(status: string) {
  switch (status) {
    case "OPEN":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "IN_PROGRESS":
      return "bg-sky-50 text-sky-700 ring-sky-200";
    case "WAITING_FOR_CUSTOMER":
      return "bg-amber-50 text-amber-800 ring-amber-200";
    case "RESOLVED":
      return "bg-slate-100 text-slate-600 ring-slate-200";
    default:
      return "bg-background text-muted ring-border";
  }
}

function priorityTone(priority: string) {
  if (priority === "CRITICAL") return "bg-rose-50 text-rose-700 ring-rose-200";
  if (priority === "HIGH") return "bg-orange-50 text-orange-800 ring-orange-200";
  if (priority === "MEDIUM") return "bg-sky-50 text-sky-700 ring-sky-200";
  return "bg-background text-muted ring-border";
}

function humanize(value: string) {
  return value.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (character) => character.toUpperCase());
}

async function readResponse(response: Response) {
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error || "The support request could not be completed.");
  }
  return body;
}

export default function CountrySupportWorkspace() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [summary, setSummary] = useState<SupportSummary>({ total: 0, open: 0, waiting: 0, urgent: 0 });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [priority, setPriority] = useState("ALL");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<SupportDetail | null>(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const activeRequestId = useRef<string | null>(null);
  const listRequestId = useRef(0);

  const loadRequests = useCallback(async () => {
    const requestId = ++listRequestId.current;
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (submittedSearch) params.set("search", submittedSearch);
    if (status !== "ALL") params.set("status", status);
    if (priority !== "ALL") params.set("priority", priority);

    try {
      const response = await fetch(`/country-admin/api/support?${params}`, { cache: "no-store" });
      const body = await readResponse(response);
      if (requestId !== listRequestId.current) return;
      setRequests(Array.isArray(body.requests) ? body.requests : []);
      setSummary(body.summary || { total: 0, open: 0, waiting: 0, urgent: 0 });
      setTotal(Number(body.pagination?.total) || 0);
      setPages(Math.max(1, Number(body.pagination?.pages) || 1));
      setError(null);
    } catch (reason) {
      if (requestId === listRequestId.current) {
        setError(reason instanceof Error ? reason.message : "Could not load country support requests.");
      }
    } finally {
      if (requestId === listRequestId.current) setLoading(false);
    }
  }, [page, priority, status, submittedSearch]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadRequests(), 180);
    return () => window.clearTimeout(timer);
  }, [loadRequests, refreshKey]);

  const loadDetail = useCallback(async (requestId: string) => {
    activeRequestId.current = requestId;
    setSelectedId(requestId);
    setSelectedRequest(null);
    setDetailLoading(true);
    setError(null);
    try {
      const response = await fetch(`/country-admin/api/support/${encodeURIComponent(requestId)}`, { cache: "no-store" });
      const body = await readResponse(response);
      if (activeRequestId.current === requestId) setSelectedRequest(body.request);
    } catch (reason) {
      if (activeRequestId.current === requestId) {
        setError(reason instanceof Error ? reason.message : "Could not open this support request.");
      }
    } finally {
      if (activeRequestId.current === requestId) setDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    const refreshWhenVisible = () => {
      if (document.visibilityState !== "visible") return;
      setRefreshKey((value) => value + 1);
      if (activeRequestId.current) void loadDetail(activeRequestId.current);
    };
    const interval = window.setInterval(refreshWhenVisible, 20000);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [loadDetail]);

  function clearSelection() {
    activeRequestId.current = null;
    setSelectedId(null);
    setSelectedRequest(null);
    setReply("");
    setError(null);
  }

  async function sendReply(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedId || !reply.trim()) return;
    setSending(true);
    setError(null);
    try {
      const response = await fetch(`/country-admin/api/support/${encodeURIComponent(selectedId)}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: reply.trim() }),
      });
      await readResponse(response);
      setReply("");
      await Promise.all([loadDetail(selectedId), loadRequests()]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not send your reply.");
    } finally {
      setSending(false);
    }
  }

  async function updateStatus(nextStatus: string) {
    if (!selectedId) return;
    setUpdatingStatus(true);
    setError(null);
    try {
      const response = await fetch(`/country-admin/api/support/${encodeURIComponent(selectedId)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      await readResponse(response);
      await Promise.all([loadDetail(selectedId), loadRequests()]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not update this support request.");
    } finally {
      setUpdatingStatus(false);
    }
  }

  function changeFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setPage(1);
    clearSelection();
  }

  const metrics = [
    { label: "Country tickets", value: summary.total, caption: "All requests in your country", icon: Inbox, tone: "bg-sky-50 text-sky-700" },
    { label: "Needs attention", value: summary.open, caption: "Open or in progress", icon: MessageCircle, tone: "bg-emerald-50 text-emerald-700" },
    { label: "Waiting on school", value: summary.waiting, caption: "Requester response needed", icon: Clock3, tone: "bg-amber-50 text-amber-800" },
    { label: "Priority queue", value: summary.urgent, caption: "High or critical, not resolved", icon: CircleAlert, tone: "bg-rose-50 text-rose-700" },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:px-10">
      <header className="relative overflow-hidden border border-border bg-surface px-5 py-6 sm:px-8 sm:py-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand/[.06] blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-brand">
              <ShieldCheck className="h-4 w-4" /> Country support operations
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Support inbox</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Manage school requests in your assigned country. Search, prioritize, and reply without leaving your workspace.
            </p>
          </div>
          <Link href="/country-admin/schools" className="inline-flex shrink-0 items-center justify-center gap-2 border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-brand transition hover:border-brand/40 hover:bg-brand/5">
            <Building2 className="h-4 w-4" /> Schools
          </Link>
        </div>
      </header>

      <section aria-label="Support overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, caption, icon: Icon, tone }) => (
          <article key={label} className="flex min-w-0 items-center gap-4 border border-border bg-surface p-4 sm:p-5">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${tone}`}><Icon className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted">{label}</p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums text-foreground">{value.toLocaleString()}</p>
              <p className="mt-0.5 truncate text-xs text-muted">{caption}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="flex min-h-0 flex-col overflow-hidden border border-border bg-surface shadow-sm">
        <div className="grid gap-3 border-b border-border bg-background/60 p-3 sm:p-4 md:grid-cols-[minmax(220px,1fr)_190px_160px_auto]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              aria-label="Search support requests"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSubmittedSearch(event.target.value.trim());
                setPage(1);
                clearSelection();
              }}
              placeholder="Search school, ticket, or requester"
              className="h-10 w-full border border-border bg-surface pl-9 pr-3 text-sm outline-none transition focus:border-brand"
            />
          </label>
          <select aria-label="Filter by ticket status" value={status} onChange={(event) => changeFilter(setStatus, event.target.value)} className="h-10 border border-border bg-surface px-3 text-sm">
            <option value="ALL">All active statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="WAITING_FOR_CUSTOMER">Waiting on school</option>
            <option value="RESOLVED">Resolved</option>
          </select>
          <select aria-label="Filter by priority" value={priority} onChange={(event) => changeFilter(setPriority, event.target.value)} className="h-10 border border-border bg-surface px-3 text-sm">
            <option value="ALL">All priorities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
          <button type="button" onClick={() => { setLoading(true); setRefreshKey((value) => value + 1); }} disabled={loading} className="inline-flex h-10 items-center justify-center gap-2 border border-border bg-surface px-3 text-sm font-semibold text-brand transition hover:bg-brand/5 disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        {error ? <div role="alert" className="border-b border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800">{error}</div> : null}

        <div className="grid h-[min(680px,calc(100dvh-350px))] min-h-[420px] grid-cols-1 overflow-hidden lg:grid-cols-[minmax(320px,.82fr)_minmax(0,1.18fr)]">
          <aside className={`min-h-0 flex-col border-border lg:flex lg:border-r ${selectedId ? "hidden" : "flex"}`} aria-label="Support ticket list">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Requests</h2>
                <p className="mt-0.5 text-xs text-muted">{total.toLocaleString()} matching tickets</p>
              </div>
              <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{PAGE_SIZE} per page</span>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {loading && requests.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted">Loading support requests…</div>
              ) : requests.length ? requests.map((request) => (
                <button
                  type="button"
                  key={request.id}
                  onClick={() => void loadDetail(request.id)}
                  aria-current={selectedId === request.id ? "true" : undefined}
                  className={`block w-full border-b border-border border-l-2 p-4 text-left transition hover:bg-background ${selectedId === request.id ? "border-l-brand bg-brand/[.04]" : "border-l-transparent"}`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0 truncate text-sm font-semibold text-foreground">{request.subject}</span>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ring-1 ring-inset ${priorityTone(request.priority)}`}>{humanize(request.priority)}</span>
                  </span>
                  <span className="mt-2 flex min-w-0 items-center justify-between gap-3">
                    <span className="truncate text-xs font-medium text-brand">{request.school.name}</span>
                    <time className="shrink-0 text-[11px] text-muted">{formatDate(request.lastMessageAt)}</time>
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted">{request.requesterName || request.requesterEmail || "School contact"}</span>
                  <span className="mt-2 flex min-w-0 items-center justify-between gap-3">
                    <span className="truncate text-xs text-muted">{request.latestMessage?.body || "No messages yet"}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusTone(request.status)}`}>{humanize(request.status)}</span>
                  </span>
                </button>
              )) : (
                <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-700"><CheckCircle2 className="h-6 w-6" /></span>
                  <p className="mt-3 text-sm font-semibold text-foreground">{error ? "Requests are unavailable" : "You’re all caught up"}</p>
                  <p className="mt-1 max-w-xs text-xs leading-5 text-muted">{error ? "Check your connection and try refreshing the inbox." : "No support tickets match the current search and filters."}</p>
                </div>
              )}
            </div>

            <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-border bg-background/50 px-3 py-2.5 text-xs text-muted">
              <span>Page {page} of {pages}</span>
              <div className="flex items-center gap-1.5">
                <button type="button" aria-label="Previous page" disabled={page <= 1 || loading} onClick={() => { setPage((value) => value - 1); clearSelection(); }} className="grid h-8 w-8 place-items-center border border-border bg-surface disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
                <button type="button" aria-label="Next page" disabled={page >= pages || loading} onClick={() => { setPage((value) => value + 1); clearSelection(); }} className="grid h-8 w-8 place-items-center border border-border bg-surface disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </footer>
          </aside>

          <section className={`min-h-0 flex-col ${selectedId ? "flex" : "hidden lg:flex"}`} aria-label="Support conversation">
            {selectedId && selectedRequest ? (
              <>
                <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border bg-background/60 p-4 sm:p-5">
                  <div className="flex min-w-0 items-start gap-3">
                    <button type="button" onClick={clearSelection} aria-label="Back to requests" className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-border bg-surface text-muted hover:text-foreground lg:hidden"><ArrowLeft className="h-4 w-4" /></button>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-xs font-semibold text-brand"><Building2 className="h-3.5 w-3.5 shrink-0" />{selectedRequest.school.name}</p>
                      <h2 className="mt-1 break-words text-base font-semibold text-foreground sm:text-lg">{selectedRequest.subject}</h2>
                      <p className="mt-1 truncate text-xs text-muted">{selectedRequest.requesterName || selectedRequest.requesterEmail || "School contact"}{selectedRequest.requesterEmail && selectedRequest.requesterName ? ` · ${selectedRequest.requesterEmail}` : ""}</p>
                    </div>
                  </div>
                  <label className="shrink-0 text-[11px] font-medium text-muted">
                    Status
                    <select aria-label="Update ticket status" value={selectedRequest.status} disabled={updatingStatus} onChange={(event) => void updateStatus(event.target.value)} className="mt-1 block max-w-40 border border-border bg-surface px-2 py-2 text-xs text-foreground disabled:opacity-60">
                      {["OPEN", "IN_PROGRESS", "WAITING_FOR_CUSTOMER", "RESOLVED"].map((value) => <option key={value} value={value}>{humanize(value)}</option>)}
                    </select>
                  </label>
                </header>

                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-surface p-4 sm:p-5">
                  <div className="text-center text-[11px] text-muted">Ticket opened {formatDate(selectedRequest.createdAt)}</div>
                  {selectedRequest.messages.map((message) => {
                    const fromSchool = message.senderRole === "SCHOOL";
                    return (
                      <article key={message.id} className={`max-w-[92%] border p-3.5 sm:max-w-[82%] ${fromSchool ? "border-border bg-background" : "ml-auto border-brand/20 bg-brand/[.05]"}`}>
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-muted">
                          <span className="font-semibold text-foreground">{message.senderName} <span className="font-normal text-muted">· {humanize(message.senderRole)}</span></span>
                          <time>{formatDate(message.createdAt)}</time>
                        </div>
                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-foreground">{message.body}</p>
                      </article>
                    );
                  })}
                </div>

                <form onSubmit={sendReply} className="shrink-0 border-t border-border bg-background p-3 sm:p-4">
                  <label htmlFor="country-support-reply" className="mb-1.5 block text-xs font-semibold text-foreground">Reply to school</label>
                  <textarea id="country-support-reply" value={reply} onChange={(event) => setReply(event.target.value)} maxLength={20000} required rows={3} placeholder="Write a clear, helpful response…" className="max-h-32 min-h-20 w-full resize-y border border-border bg-surface p-3 text-sm leading-5 outline-none transition focus:border-brand" />
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-muted">{reply.length.toLocaleString()} / 20,000</span>
                    <button type="submit" disabled={sending || !reply.trim() || selectedRequest.status === "CLOSED"} className="inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50">
                      <Send className="h-4 w-4" />{sending ? "Sending…" : "Send reply"}
                    </button>
                  </div>
                </form>
              </>
            ) : selectedId && detailLoading ? (
              <div className="flex flex-1 items-center justify-center text-sm text-muted"><RefreshCw className="mr-2 h-4 w-4 animate-spin" />Loading conversation…</div>
            ) : selectedId ? (
              <div className="flex flex-1 items-center justify-center p-8 text-sm text-muted">Unable to load this conversation. Select it again to retry.</div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand"><MessageCircle className="h-6 w-6" /></span>
                <h2 className="mt-4 text-sm font-semibold text-foreground">Your support workspace</h2>
                <p className="mt-1 max-w-sm text-xs leading-5 text-muted">Select a ticket to read its history, update its status, or reply to the school.</p>
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

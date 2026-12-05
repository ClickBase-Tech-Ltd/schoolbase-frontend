"use client";

import { useEffect, useState } from "react";
import { getBackendUrl } from "@/lib/backend-url";
import type { ActivitySummary, AuditLog } from "./audit-types";
import AuditReportView from "./audit-report-view";

type AuditResponse = { logs?: AuditLog[]; pagination?: { total?: number } };

type AuditEventFilter = { events: string[]; eventPrefixes: string[]; label?: string };
const AUDIT_EXPORT_LIMIT = 5000;
const AUDIT_EXPORT_PAGE_SIZE = 200;

function getInitialAuditParameter(name: string) {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(name);
}

function getInitialAuditPage() {
  const value = Number(getInitialAuditParameter("page"));
  return Number.isInteger(value) && value > 0 ? value : 1;
}

function getInitialAuditPageSize() {
  const value = Number(getInitialAuditParameter("limit"));
  return [25, 50, 100].includes(value) ? value : 50;
}

function getInitialAuditEventFilter(): AuditEventFilter | null {
  const events = getInitialAuditParameter("events")?.split(",").filter(Boolean) || [];
  const eventPrefixes = getInitialAuditParameter("eventPrefixes")?.split(",").filter(Boolean) || [];
  if (!events.length && !eventPrefixes.length) return null;
  return {
    events,
    eventPrefixes,
    label: getInitialAuditParameter("actionLabel") || undefined,
  };
}

function getInitialAuditDay() {
  const value = getInitialAuditParameter("day");
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : value;
}

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [totalEvents, setTotalEvents] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(getInitialAuditPage);
  const [pageSize, setPageSize] = useState(getInitialAuditPageSize);
  const [search, setSearch] = useState(() => getInitialAuditParameter("search") || "");
  const [searchQuery, setSearchQuery] = useState(() => getInitialAuditParameter("search") || "");
  const [schoolFilter, setSchoolFilter] = useState(() => {
    if (typeof window === "undefined") return "ALL";
    return new URLSearchParams(window.location.search).get("school") || "ALL";
  });
  const [categoryFilter, setCategoryFilter] = useState(() => {
    if (typeof window === "undefined") return "ALL";
    return new URLSearchParams(window.location.search).get("category") || "ALL";
  });
  const [outcomeFilter, setOutcomeFilter] = useState(() => getInitialAuditParameter("outcome") || "ALL");
  const [countryFilter, setCountryFilter] = useState(() => {
    if (typeof window === "undefined") return "ALL";
    return new URLSearchParams(window.location.search).get("country") || "ALL";
  });
  const [actorRoleFilter, setActorRoleFilter] = useState(() => {
    if (typeof window === "undefined") return "ALL";
    return new URLSearchParams(window.location.search).get("actorRole") || "ALL";
  });
  const [actorFilter, setActorFilter] = useState(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("actor") || "";
  });
  const [timeFilter, setTimeFilter] = useState(() => {
    const value = getInitialAuditParameter("range");
    return ["24H", "7D", "30D", "90D"].includes(value || "") ? value! : "90D";
  });
  const [selectedDay, setSelectedDay] = useState<string | null>(getInitialAuditDay);
  const [eventFilter, setEventFilter] = useState<AuditEventFilter | null>(getInitialAuditEventFilter);
  const [summary, setSummary] = useState<ActivitySummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setSearchQuery(search.trim()), 250);
    return () => window.clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    [
      "page", "limit", "search", "school", "category", "outcome", "country",
      "actorRole", "actor", "range", "day", "events", "eventPrefixes", "actionLabel",
    ].forEach((key) => params.delete(key));
    if (page > 1) params.set("page", String(page));
    if (pageSize !== 50) params.set("limit", String(pageSize));
    if (search.trim()) params.set("search", search.trim());
    if (schoolFilter !== "ALL") params.set("school", schoolFilter);
    if (categoryFilter !== "ALL") params.set("category", categoryFilter);
    if (outcomeFilter !== "ALL") params.set("outcome", outcomeFilter);
    if (countryFilter !== "ALL") params.set("country", countryFilter);
    if (actorRoleFilter !== "ALL") params.set("actorRole", actorRoleFilter);
    if (actorFilter.trim()) params.set("actor", actorFilter.trim());
    if (timeFilter !== "90D") params.set("range", timeFilter);
    if (selectedDay) params.set("day", selectedDay);
    if (eventFilter?.events.length) params.set("events", eventFilter.events.join(","));
    if (eventFilter?.eventPrefixes.length) params.set("eventPrefixes", eventFilter.eventPrefixes.join(","));
    if (eventFilter?.label) params.set("actionLabel", eventFilter.label);
    window.history.replaceState(null, "", url);
  }, [actorFilter, actorRoleFilter, categoryFilter, countryFilter, eventFilter, outcomeFilter, page, pageSize, schoolFilter, search, selectedDay, timeFilter]);

  useEffect(() => {
    const controller = new AbortController();
    const days = timeFilter === "24H" ? 1 : Number.parseInt(timeFilter, 10);
    fetch(`${getBackendUrl()}/schoolbase-admin/api/activity-summary?days=${days}`, {
      credentials: "include",
      signal: controller.signal,
    }).then(async (response) => {
      if (!response.ok) {
        const message = response.status === 401 || response.status === 403
          ? "Your platform-admin session has expired. Sign in again to view audit summaries."
          : `Audit summary could not be loaded (HTTP ${response.status}).`;
        throw new Error(message);
      }
      const data = await response.json();
      setSummary(data);
      setSummaryError(null);
    }).catch((summaryError: unknown) => {
      if (!(summaryError instanceof DOMException && summaryError.name === "AbortError")) {
        setSummaryError(summaryError instanceof Error ? summaryError.message : "Audit summary could not be loaded.");
        console.error("Failed to load audit summary:", summaryError);
      }
    });
    return () => controller.abort();
  }, [refreshToken, timeFilter]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadAuditEvents() {
      setLoading(true);
      setError(null);
      const days = timeFilter === "24H" ? 1 : Number.parseInt(timeFilter, 10);
      const params = new URLSearchParams({ page: String(page), limit: String(pageSize), days: String(days) });
      if (selectedDay) {
        const dayStart = new Date(`${selectedDay}T00:00:00.000Z`);
        const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
        params.set("from", dayStart.toISOString());
        params.set("to", dayEnd.toISOString());
      }
      if (searchQuery) params.set("search", searchQuery);
      if (schoolFilter !== "ALL") params.set("school", schoolFilter);
      if (categoryFilter !== "ALL") params.set("category", categoryFilter);
      if (outcomeFilter !== "ALL") params.set("outcome", outcomeFilter);
      if (countryFilter !== "ALL") params.set("country", countryFilter);
      if (actorRoleFilter !== "ALL") params.set("actorRole", actorRoleFilter);
      if (actorFilter.trim()) params.set("actor", actorFilter.trim());
      if (eventFilter?.events.length) params.set("events", eventFilter.events.join(","));
      if (eventFilter?.eventPrefixes.length) params.set("eventPrefixes", eventFilter.eventPrefixes.join(","));
      try {
        const response = await fetch(`${getBackendUrl()}/schoolbase-admin/api/audit-logs?${params.toString()}`, {
          credentials: "include",
          signal: controller.signal,
        });
        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            throw new Error("Your platform-admin session has expired or is missing. Sign in again to view audit activity.");
          }
          throw new Error(`Audit activity could not be loaded (HTTP ${response.status}). Check your connection and try again.`);
        }
        const data = await response.json() as AuditResponse;
        setLogs(data.logs || []);
        setTotalEvents(Number(data.pagination?.total ?? data.logs?.length ?? 0));
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === "AbortError") return;
        console.error("Failed to load audit logs:", loadError);
        setError(loadError instanceof Error ? loadError.message : "Audit activity could not be loaded.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }
    void loadAuditEvents();
    return () => controller.abort();
  }, [actorFilter, actorRoleFilter, categoryFilter, countryFilter, eventFilter, outcomeFilter, page, pageSize, refreshToken, schoolFilter, searchQuery, selectedDay, timeFilter]);

  async function exportFilteredAuditEvents() {
    setExporting(true);
    setExportStatus("");

    const buildParams = (requestedPage: number) => {
      const days = timeFilter === "24H" ? 1 : Number.parseInt(timeFilter, 10);
      const params = new URLSearchParams({
        page: String(requestedPage),
        limit: String(AUDIT_EXPORT_PAGE_SIZE),
        days: String(days),
      });
      if (selectedDay) {
        const dayStart = new Date(`${selectedDay}T00:00:00.000Z`);
        params.set("from", dayStart.toISOString());
        params.set("to", new Date(dayStart.getTime() + 24 * 60 * 60 * 1000).toISOString());
      }
      if (searchQuery) params.set("search", searchQuery);
      if (schoolFilter !== "ALL") params.set("school", schoolFilter);
      if (categoryFilter !== "ALL") params.set("category", categoryFilter);
      if (outcomeFilter !== "ALL") params.set("outcome", outcomeFilter);
      if (countryFilter !== "ALL") params.set("country", countryFilter);
      if (actorRoleFilter !== "ALL") params.set("actorRole", actorRoleFilter);
      if (actorFilter.trim()) params.set("actor", actorFilter.trim());
      if (eventFilter?.events.length) params.set("events", eventFilter.events.join(","));
      if (eventFilter?.eventPrefixes.length) params.set("eventPrefixes", eventFilter.eventPrefixes.join(","));
      return params;
    };

    const fetchPage = async (requestedPage: number) => {
      const response = await fetch(
        `${getBackendUrl()}/schoolbase-admin/api/audit-logs?${buildParams(requestedPage).toString()}`,
        { credentials: "include" },
      );
      const data = await response.json().catch(() => null) as (AuditResponse & { message?: unknown }) | null;
      if (!response.ok) {
        throw new Error(data && "message" in data && typeof data.message === "string"
          ? data.message
          : `Audit export could not load page ${requestedPage} (HTTP ${response.status}).`);
      }
      const resultLogs = data?.logs;
      const resultTotal = data?.pagination?.total;
      if (!Array.isArray(resultLogs) || typeof resultTotal !== "number" || !Number.isFinite(resultTotal)) {
        throw new Error(`Audit export page ${requestedPage} returned an invalid response.`);
      }
      return { logs: resultLogs, total: resultTotal };
    };

    try {
      const firstPage = await fetchPage(1);
      const total = firstPage.total;
      const rows = [...firstPage.logs];
      const pagesToFetch = Math.min(
        Math.ceil(total / AUDIT_EXPORT_PAGE_SIZE),
        Math.ceil(AUDIT_EXPORT_LIMIT / AUDIT_EXPORT_PAGE_SIZE),
      );
      for (let startPage = 2; startPage <= pagesToFetch; startPage += 5) {
        const pageNumbers = Array.from(
          { length: Math.min(5, pagesToFetch - startPage + 1) },
          (_, index) => startPage + index,
        );
        const nextPages = await Promise.all(pageNumbers.map(fetchPage));
        nextPages.forEach((result) => rows.push(...result.logs));
      }

      const columns = [
        "Recorded at (UTC)", "Event", "Category", "Action", "Outcome", "Summary",
        "Actor", "Actor role", "School", "Resource type", "Resource reference", "Request reference",
      ];
      const csvValue = (value: string) => {
        const safeValue = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
        return `"${safeValue.replace(/"/g, '""')}"`;
      };
      const csvRows = rows.map((log) => [
        log.createdAt && !Number.isNaN(new Date(log.createdAt).getTime()) ? new Date(log.createdAt).toISOString() : "",
        log.event || "",
        log.category,
        log.action,
        log.outcome,
        log.summary,
        log.user?.name || "Unattributed actor",
        log.actorRole || "",
        log.school?.name || "Platform-wide",
        log.resourceType,
        log.resourceId || "",
        log.requestId || "",
      ]);
      const csv = [columns, ...csvRows].map((row) => row.map(csvValue).join(",")).join("\r\n");
      const objectUrl = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `schoolbase-audit-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      const capped = total > rows.length;
      setExportStatus(`Exported ${rows.length.toLocaleString()} of ${total.toLocaleString()} matching events${capped ? `; export is capped at ${AUDIT_EXPORT_LIMIT.toLocaleString()} rows` : ""}. Sensitive details and actor email addresses were excluded.`);
    } catch (exportError) {
      console.error("Failed to export filtered audit events:", exportError);
      setExportStatus(exportError instanceof Error ? exportError.message : "Audit export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return <AuditReportView
    logs={logs}
    summary={summary}
    summaryError={summaryError}
    totalEvents={totalEvents}
    page={page}
    pageSize={pageSize}
    setPage={setPage}
    setPageSize={setPageSize}
    search={search}
    setSearch={(value) => { setSearch(value); setEventFilter(null); setPage(1); }}
    setEventFilter={(filter) => { setEventFilter(filter); setSearch(""); setSearchQuery(""); setPage(1); }}
    schoolFilter={schoolFilter}
    setSchoolFilter={(value) => { setSchoolFilter(value); setEventFilter(null); setPage(1); }}
    categoryFilter={categoryFilter}
    setCategoryFilter={setCategoryFilter}
    actorRoleFilter={actorRoleFilter}
    setActorRoleFilter={setActorRoleFilter}
    countryFilter={countryFilter}
    setCountryFilter={setCountryFilter}
    actorFilter={actorFilter}
    setActorFilter={setActorFilter}
    outcomeFilter={outcomeFilter}
    setOutcomeFilter={setOutcomeFilter}
    eventFilterLabel={eventFilter?.label || null}
    timeFilter={timeFilter}
    setTimeFilter={(value) => { setTimeFilter(value); setSelectedDay(null); setPage(1); }}
    selectedDay={selectedDay}
    setSelectedDay={(value) => { setSelectedDay(value); setPage(1); }}
    loading={loading}
    refreshing={refreshing}
    error={error}
    exporting={exporting}
    exportStatus={exportStatus}
    onExport={() => void exportFilteredAuditEvents()}
    onRefresh={() => { setRefreshing(true); setRefreshToken((value) => value + 1); }}
    onReset={() => {
      setSearch("");
      setSearchQuery("");
      setSchoolFilter("ALL");
      setCategoryFilter("ALL");
      setOutcomeFilter("ALL");
      setCountryFilter("ALL");
      setActorRoleFilter("ALL");
      setActorFilter("");
      setTimeFilter("90D");
      setSelectedDay(null);
      setEventFilter(null);
      setPage(1);
    }}
  />;
}

"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  CheckCircle2,
  Clock,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { resultStatusLabel, type ResultStatus } from "@/lib/format";
import TeacherPageHeader from "@/components/teacher-page-header";

const PHASE_CONFIG = {
  EARLY_YEARS: { label: "Early Years", color: "bg-purple-100 text-purple-800" },
  PRIMARY: { label: "Primary", color: "bg-blue-100 text-blue-800" },
  SECONDARY: { label: "Secondary", color: "bg-green-100 text-green-800" },
  ALL: { label: "All Phases", color: "bg-gray-100 text-gray-800" },
};

const STATUS_CONFIG = {
  DRAFT: { label: "Draft", icon: Clock, color: "text-gray-600", bg: "bg-gray-50" },
  APPROVED: { label: "Ready to Publish", icon: CheckCircle2, color: "text-blue-600", bg: "bg-blue-50" },
  PUBLISHED: { label: "Published", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
  ALL: { label: "All Statuses", icon: FileText, color: "text-gray-600", bg: "bg-gray-50" },
};

const PHASE_ORDER = ["ALL", "EARLY_YEARS", "PRIMARY", "SECONDARY"];
const STATUS_ORDER = ["ALL", "PUBLISHED", "APPROVED", "DRAFT"];
const ITEMS_PER_PAGE = 15;

type SessionOption = { name?: string; isCurrent?: boolean };

const getSessionValue = (assessment: Assessment) =>
  assessment.sessionName || assessment.term?.academicYear?.name || "No session";

const getDefaultSessionOption = (assessments: Assessment[], sessions: SessionOption[] = []) => {
  const currentSession = sessions.find((session) => session.isCurrent);
  if (currentSession?.name) {
    return currentSession.name;
  }

  const currentSessionAssessment = assessments.find(
    (assessment) => assessment.term?.academicYear?.isCurrent === true
  );

  return currentSessionAssessment ? getSessionValue(currentSessionAssessment) : "ALL";
};

const getDefaultTermOption = (assessments: Assessment[], selectedSession: string) => {
  const matchingAssessments = assessments.filter((assessment) => {
    if (selectedSession === "ALL") return true;
    return getSessionValue(assessment) === selectedSession;
  });

  const currentTermAssessment = matchingAssessments.find(
    (assessment) => assessment.term?.academicYear?.isCurrent === true && assessment.term?.id
  );

  if (currentTermAssessment?.term?.id) {
    return String(currentTermAssessment.term.id);
  }

  const firstTermAssessment = matchingAssessments.find((assessment) => assessment.term?.id);
  return firstTermAssessment ? String(firstTermAssessment.term.id) : "ALL";
};

interface Assessment {
  id: string;
  name: string;
  sessionName?: string;
  phase: string;
  status: ResultStatus;
  isLocked?: boolean;
  canEdit?: boolean;
  term: { id?: string; name: string; academicYear?: { name?: string; isCurrent?: boolean } };
  _count?: { results: number };
  studentCount?: number;
  entryCount?: number;
  subjectCount?: number;
  subjects?: Array<{ id: string | null; name: string }>;
  results?: Array<{
    pupilId: string;
    totalScore: number | null;
    grade: string | null;
  }>;
  createdAt?: string;
  subject?: {
    name: string;
  };
}

export default function TeacherResultsEnhancedClient({
  assessments,
  sessions = [],
  initialSubject,
}: {
  assessments: Assessment[];
  sessions?: SessionOption[];
  initialSubject?: string | null;
}) {
  const [activePhase, setActivePhase] = useState("ALL");
  const [activeStatus, setActiveStatus] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState(initialSubject ?? "");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSession, setSelectedSession] = useState(() => getDefaultSessionOption(assessments, sessions));
  const [selectedTerm, setSelectedTerm] = useState(() => getDefaultTermOption(assessments, getDefaultSessionOption(assessments, sessions)));

  const sessionOptions = useMemo(() => {
    const uniqueSessions = Array.from(
      new Set(
        (sessions.length > 0
          ? sessions.map((session) => session.name).filter(Boolean)
          : assessments.map(getSessionValue)
        ).filter(Boolean)
      )
    );

    return [{ value: "ALL", label: "All Sessions" }, ...uniqueSessions.map((value) => ({ value, label: value }))];
  }, [assessments, sessions]);

  const uniqueTerms = useMemo(() => {
    const matchingAssessments = assessments.filter((assessment) => {
      if (selectedSession === "ALL") return true;
      return getSessionValue(assessment) === selectedSession;
    });

    const terms = new Map<string, { value: string; label: string }>();
    matchingAssessments.forEach((assessment) => {
      if (assessment.term?.id && assessment.term?.name) {
        terms.set(String(assessment.term.id), {
          value: String(assessment.term.id),
          label: assessment.term.name,
        });
      }
    });

    return [{ value: "ALL", label: "All Terms" }, ...Array.from(terms.values())];
  }, [assessments, selectedSession]);

  // Calculate stats for quick stat cards
  const stats = useMemo(() => {
    const pending = assessments.filter((a) => a.status === "DRAFT").length;
    const readyToPublish = assessments.filter((a) => a.status === "APPROVED").length;
    const published = assessments.filter((a) => a.status === "PUBLISHED").length;
    const incomplete = assessments.filter((a) => {
      const entered = a.entryCount ?? a._count?.results ?? 0;
      const total = a.studentCount ?? 0;
      return a.status !== "PUBLISHED" && total > 0 && entered < total;
    }).length;

    return { pending, readyToPublish, published, incomplete };
  }, [assessments]);

  // Filter assessments
  const filteredAssessments = useMemo(() => {
    let filtered = assessments;

    if (activePhase !== "ALL") {
      filtered = filtered.filter((a) => a.phase === activePhase);
    }

    if (activeStatus !== "ALL") {
      filtered = filtered.filter((a) => a.status === activeStatus);
    }

    if (selectedSession !== "ALL") {
      filtered = filtered.filter((a) => getSessionValue(a) === selectedSession);
    }

    if (selectedTerm !== "ALL") {
      filtered = filtered.filter((a) => String(a.term?.id) === selectedTerm);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((a) => {
        const name = (a.name || "").toLowerCase();
        const termName = (a.term?.name || "").toLowerCase();
        const subjectNames = (a.subjects || []).map((subject) => subject.name.toLowerCase());
        return (
          name.includes(query) ||
          termName.includes(query) ||
          subjectNames.some((subjectName) => subjectName.includes(query))
        );
      });
    }

    return filtered;
  }, [assessments, activePhase, activeStatus, selectedSession, selectedTerm, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredAssessments.length / ITEMS_PER_PAGE);
  const paginatedAssessments = filteredAssessments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  // Calculate assessment progress
  const calculateProgress = (assessment: Assessment) => {
    const totalStudents = assessment.studentCount ?? 0;
    const entered = assessment.entryCount ?? assessment._count?.results ?? 0;

    if (totalStudents === 0) return 0;

    const percentage = Math.round((entered / totalStudents) * 100);
    return Math.min(100, percentage);
  };

  const getPhaseStats = (phase: string) => {
    if (phase === "ALL") return assessments.length;
    return assessments.filter((a) => a.phase === phase).length;
  };

  const getStatusStats = (status: string) => {
    if (status === "ALL") return assessments.length;
    return assessments.filter((a) => a.status === status).length;
  };

  return (
    <main className="min-h-screen pb-12">
    <div className="mx-auto max-w-7xl space-y-6 px-2 py-8 sm:px-8 lg:px-12">
      <TeacherPageHeader icon={FileText} title="Assessment Results" description="Review, enter, and follow up on student assessment results across your classes." count={`${assessments.length} assessments`} />

      {filteredAssessments.length === 0 && (searchQuery || initialSubject) && (
        <div className="border border-[#f0d58a] bg-[#fff9e8] px-4 py-3">
          <p className="text-sm font-semibold text-amber-900">No assessments found for &quot;{searchQuery || initialSubject}&quot;</p>
          <p className="text-sm text-amber-900 mt-1">If you expected to see an assessment for this subject, it may not have been created yet. Contact your administrator or check the assessments list.</p>
          <div className="mt-3">
            <Link href="/teacher/results" className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white border border-border px-3 py-2 text-sm font-medium text-brand hover:bg-brand/5">View all assessments</Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Pending entry", value: stats.pending, detail: "Awaiting score entry", icon: Clock, tone: "text-brand", bg: "bg-brand/10" },
          { label: "Incomplete", value: stats.incomplete, detail: "Partial entries", icon: AlertCircle, tone: "text-orange-700", bg: "bg-orange-50" },
          { label: "Ready to publish", value: stats.readyToPublish, detail: "Approved by admin", icon: CheckCircle2, tone: "text-amber-700", bg: "bg-amber-50" },
          { label: "Published", value: stats.published, detail: "Live for parents", icon: TrendingUp, tone: "text-emerald-700", bg: "bg-emerald-50" },
        ].map((stat) => {
          const Icon = stat.icon;
          return <article key={stat.label} className="group border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-sm"><div className="flex items-start justify-between gap-3"><div className={`flex h-9 w-9 items-center justify-center rounded-md ${stat.bg}`}><Icon className={`h-4 w-4 ${stat.tone}`} /></div><TrendingUp className="h-4 w-4 text-muted transition group-hover:text-brand" /></div><p className="mt-5 text-[11px] font-bold uppercase tracking-[.14em] text-muted">{stat.label}</p><p className={`mt-1 text-2xl font-semibold tracking-tight ${stat.tone}`}>{stat.value}</p><p className="mt-1 text-xs text-muted">{stat.detail}</p></article>;
        })}
      </div>

      {/* Search Bar */}
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by assessment name, term, or subject..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleFilterChange();
            }}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-brand transition"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Phase Tabs */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm font-medium text-muted min-w-fit">Phase:</span>
          <div className="flex flex-wrap gap-2">
            {PHASE_ORDER.map((phase) => {
              const count = getPhaseStats(phase);
              const config = PHASE_CONFIG[phase as keyof typeof PHASE_CONFIG];
              const isActive = activePhase === phase;

              return (
                <button
                  key={phase}
                  onClick={() => {
                    setActivePhase(phase);
                    handleFilterChange();
                  }}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "border-brand bg-brand text-white"
                      : "bg-background text-muted hover:bg-surface border border-border"
                  }`}
                >
                  {config.label}
                  <span className="ml-1 inline-block">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Session, Term & Status Dropdowns */}
        <div className="flex gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted">Session:</label>
            <select
              value={selectedSession}
              onChange={(e) => {
                setSelectedSession(e.target.value);
                setSelectedTerm("ALL");
                handleFilterChange();
              }}
              className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:bg-background focus:outline-none focus:ring-2 focus:ring-brand transition"
            >
              {sessionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted">Term:</label>
            <select
              value={selectedTerm}
              onChange={(e) => {
                setSelectedTerm(e.target.value);
                handleFilterChange();
              }}
              className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:bg-background focus:outline-none focus:ring-2 focus:ring-brand transition"
            >
              {uniqueTerms.map((term) => (
                <option key={term.value} value={term.value}>
                  {term.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted">Status:</label>
            <select
              value={activeStatus}
              onChange={(e) => {
                setActiveStatus(e.target.value);
                handleFilterChange();
              }}
              className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:bg-background focus:outline-none focus:ring-2 focus:ring-brand transition"
            >
              {STATUS_ORDER.map((status) => {
                const count = getStatusStats(status);
                const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];
                return (
                  <option key={status} value={status}>
                    {config.label} ({count})
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="text-sm text-muted">
        Showing {paginatedAssessments.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}–
        {Math.min(currentPage * ITEMS_PER_PAGE, filteredAssessments.length)} of{" "}
        {filteredAssessments.length} assessment{filteredAssessments.length !== 1 ? "s" : ""}
        {searchQuery && <span className="ml-1">matching &quot;{searchQuery}&quot;</span>}
      </div>

      {/* Assessment Cards - Professional Grid */}
      {paginatedAssessments.length > 0 ? (
        <div className="space-y-2">
          {paginatedAssessments.map((assessment) => {
            const progress = calculateProgress(assessment);
            const isPublished = assessment.status === "PUBLISHED";
            const isDraft = assessment.status === "DRAFT";
            const isLocked = Boolean(assessment.isLocked);
            const accentBorder = isPublished
              ? "border-l-emerald-500"
              : assessment.status === "APPROVED"
                ? "border-l-amber-500"
                : "border-l-brand";
            const phaseConfig = PHASE_CONFIG[assessment.phase as keyof typeof PHASE_CONFIG];
            const statusConfig = STATUS_CONFIG[assessment.status as keyof typeof STATUS_CONFIG];
            const StatusIcon = statusConfig.icon;

            return (
              <Link key={assessment.id} href={`/teacher/results/${assessment.id}`} className="cursor-pointer">
                <div className={`grid min-w-0 grid-cols-1 gap-3 border border-border border-l-4 bg-surface p-3.5 transition hover:border-brand/40 hover:bg-brand-light lg:grid-cols-[minmax(220px,1fr)_minmax(260px,1.25fr)_minmax(210px,auto)] lg:items-center ${accentBorder}`}>
                  <div className="min-w-0 space-y-2">
                  {/* Header */}
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-semibold text-foreground">
                        {assessment.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {assessment.term?.name}
                      </p>
                    </div>
                    <div className="ml-2 flex min-w-0 max-w-[48%] flex-wrap items-center justify-end gap-1">
                      {isLocked && (
                        <Badge variant="warning" className="flex items-center gap-1 px-1.5 py-0.5 text-[10px]">
                          <AlertCircle className="w-3 h-3" />
                          Locked
                        </Badge>
                      )}
                      <Badge
                        variant={
                          isPublished ? "success" : assessment.status === "APPROVED" ? "brand" : "default"
                        }
                        className="min-w-0 max-w-full flex items-center gap-1 whitespace-normal break-words px-1.5 py-0.5 text-left text-[10px]"
                      >
                        <StatusIcon className="w-3 h-3" />
                        {resultStatusLabel(assessment.status)}
                      </Badge>
                    </div>
                  </div>

                  {/* Phase Badge */}
                  <div>
                    <span className={`inline-block border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${phaseConfig.color}`}>
                      {phaseConfig.label}
                    </span>
                  </div>
                  </div>

                  <div className="min-w-0 space-y-3">
                  {/* Progress Section */}
                  <div className="mb-0 space-y-1.5">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Score progress</p>
                      <p className="text-xs font-bold text-brand">{progress}%</p>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-background">
                      <div
                        className="h-full bg-brand transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mb-0 grid min-w-0 grid-cols-3 gap-2 border-y border-border bg-background px-2 py-2 text-center">
                    <div className="min-w-0">
                      <p className="break-words text-[10px] uppercase tracking-wide text-muted">Students</p>
                      <p className="text-base font-bold text-foreground">
                              {assessment.studentCount ?? assessment._count?.results ?? 0}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="break-words text-[10px] uppercase tracking-wide text-muted">Entries</p>
                      <p className="text-base font-bold text-foreground">
                              {assessment.entryCount ?? assessment._count?.results ?? 0}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="break-words text-[10px] uppercase tracking-wide text-muted">Left</p>
                      <p className="text-base font-bold text-orange-600">
                              {Math.max(
                                0,
                                (assessment.studentCount ?? assessment._count?.results ?? 0) -
                                  (assessment.entryCount ?? assessment._count?.results ?? 0)
                              )}
                      </p>
                    </div>
                  </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex min-w-0 gap-2 lg:flex-col">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/teacher/results/${assessment.id}`;
                      }}
                      className="inline-flex min-w-0 flex-1 flex-wrap cursor-pointer items-center justify-center gap-1 whitespace-normal break-words bg-brand px-2.5 py-1.5 text-center text-xs font-semibold leading-4 text-white transition hover:bg-brand-dark"
                    >
                      {isPublished ? "View Results" : isDraft ? "Enter Scores" : "Continue"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    {!isPublished && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.href = `/teacher/results/${assessment.id}/subjects`;
                        }}
                        className="min-w-0 flex-1 cursor-pointer whitespace-normal break-words border border-brand px-2.5 py-1.5 text-center text-xs font-semibold leading-4 text-brand transition hover:bg-brand/5"
                      >
                        By Subject
                      </button>
                    )}
                    {isPublished && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.href = `/teacher/results/${assessment.id}/analytics`;
                        }}
                        className="inline-flex min-w-0 flex-1 flex-wrap cursor-pointer items-center justify-center gap-1 whitespace-normal break-words border border-border px-2.5 py-1.5 text-center text-xs font-semibold leading-4 text-foreground transition hover:bg-background"
                      >
                        <BarChart3 className="w-4 h-4" />
                        Analytics
                      </button>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 rounded-lg border border-border bg-surface">
          <FileText className="w-16 h-16 text-muted mx-auto mb-4 opacity-50" />
          <p className="text-lg font-semibold text-foreground mb-2">No Assessments Found</p>
          <p className="text-sm text-muted">
            No assessments match your current filters. Try adjusting your search criteria.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-border pt-6">
          <div className="text-sm text-muted">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="cursor-pointer rounded px-3 py-1.5 border border-border text-sm font-medium text-foreground hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                return (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                );
              })
              .map((page, index, arr) => (
                <div key={page}>
                  {index > 0 && arr[index - 1] !== page - 1 && (
                    <span className="px-1 py-1.5 text-sm text-muted">…</span>
                  )}
                  <button
                    onClick={() => setCurrentPage(page)}
                    className={`cursor-pointer rounded px-3 py-1.5 text-sm font-medium transition ${
                      page === currentPage
                        ? "bg-brand text-white"
                        : "border border-border text-foreground hover:bg-background"
                    }`}
                  >
                    {page}
                  </button>
                </div>
              ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="cursor-pointer rounded px-3 py-1.5 border border-border text-sm font-medium text-foreground hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
    </main>
  );
}

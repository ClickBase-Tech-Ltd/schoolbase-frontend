'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import {
  AlertCircle,
  Award,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  FilePlus2,
  History,
  LockKeyhole,
  LockOpen,
  Loader,
  PencilLine,
  RefreshCw,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { format, startOfMinute } from 'date-fns';

interface AuditEntry {
  id: string;
  action: string;
  changes: Record<string, unknown>;
  changedBy: string;
  actorName: string;
  actorRole: string | null;
  changedAt: string;
  resultId: string;
  pupilId: string;
  pupilName: string | null;
  admissionNo: string | null;
  subjectName: string | null;
}

interface AuditTrailProps {
  assessmentId: string;
  schoolId?: string | null;
}

interface TimelineGroup {
  key: string;
  action: string;
  actorName: string;
  actorRole: string | null;
  changedAt: string;
  entries: AuditEntry[];
}

const pageSize = 100;
const groupedActions = new Set([
  'GRADE_CALCULATED',
  'BATCH_LOCKED',
  'BATCH_UNLOCKED',
  'ASSESSMENT_PUBLISHED',
  'ASSESSMENT_UNPUBLISHED',
]);

const actionLabels: Record<string, string> = {
  SCORE_ENTERED: 'Score entered',
  SCORE_EDITED: 'Score updated',
  GRADE_CALCULATED: 'Grade calculated',
  POSITION_CALCULATED: 'Position calculated',
  LOCKED: 'Result locked',
  UNLOCKED: 'Result unlocked',
  BATCH_LOCKED: 'Results locked',
  BATCH_UNLOCKED: 'Results unlocked',
  PUBLISHED: 'Result published',
  UNPUBLISHED: 'Result unpublished',
  ASSESSMENT_PUBLISHED: 'Assessment published',
  ASSESSMENT_UNPUBLISHED: 'Assessment unpublished',
};

const groupedActionLabels: Record<string, string> = {
  GRADE_CALCULATED: 'Grades calculated',
  BATCH_LOCKED: 'Results locked',
  BATCH_UNLOCKED: 'Results unlocked',
  ASSESSMENT_PUBLISHED: 'Results published',
  ASSESSMENT_UNPUBLISHED: 'Results unpublished',
};

const actionStyles: Record<string, string> = {
  SCORE_ENTERED: 'border-blue-200 bg-blue-50 text-blue-700',
  SCORE_EDITED: 'border-amber-200 bg-amber-50 text-amber-700',
  GRADE_CALCULATED: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  POSITION_CALCULATED: 'border-violet-200 bg-violet-50 text-violet-700',
  LOCKED: 'border-red-200 bg-red-50 text-red-700',
  BATCH_LOCKED: 'border-red-200 bg-red-50 text-red-700',
  UNLOCKED: 'border-orange-200 bg-orange-50 text-orange-700',
  BATCH_UNLOCKED: 'border-orange-200 bg-orange-50 text-orange-700',
  PUBLISHED: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  ASSESSMENT_PUBLISHED: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  UNPUBLISHED: 'border-slate-200 bg-slate-50 text-slate-600',
  ASSESSMENT_UNPUBLISHED: 'border-slate-200 bg-slate-50 text-slate-600',
};

const actionIcons: Record<string, LucideIcon> = {
  SCORE_ENTERED: FilePlus2,
  SCORE_EDITED: PencilLine,
  GRADE_CALCULATED: Calculator,
  POSITION_CALCULATED: Award,
  LOCKED: LockKeyhole,
  BATCH_LOCKED: LockKeyhole,
  UNLOCKED: LockOpen,
  BATCH_UNLOCKED: LockOpen,
  PUBLISHED: CheckCircle2,
  ASSESSMENT_PUBLISHED: FileCheck2,
  UNPUBLISHED: RotateCcw,
  ASSESSMENT_UNPUBLISHED: RotateCcw,
};

const changeLabels: Record<string, string> = {
  totalScore: 'Total score',
  grade: 'Grade',
  caScore: 'CA score',
  testScore: 'Test score',
  examScore: 'Exam score',
  position: 'Position',
  status: 'Status',
  reason: 'Reason',
};

function getTimelineGroups(audits: AuditEntry[]): TimelineGroup[] {
  const groups = new Map<string, TimelineGroup>();

  for (const audit of audits) {
    const minute = startOfMinute(new Date(audit.changedAt)).toISOString();
    const key = groupedActions.has(audit.action)
      ? `${audit.action}|${audit.changedBy}|${minute}`
      : audit.id;
    const existing = groups.get(key);
    if (existing) {
      existing.entries.push(audit);
    } else {
      groups.set(key, {
        key,
        action: audit.action,
        actorName: audit.actorName,
        actorRole: audit.actorRole,
        changedAt: audit.changedAt,
        entries: [audit],
      });
    }
  }

  return [...groups.values()];
}

function formatChangeValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function getChangeLabel(key: string): string {
  return changeLabels[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());
}

export function AuditTrail({ assessmentId, schoolId }: AuditTrailProps) {
  const [audits, setAudits] = useState<AuditEntry[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [schoolIdState, setSchoolIdState] = useState<string | null>(null);
  const effectiveSchoolId = schoolId ?? schoolIdState;

  useEffect(() => {
    if (schoolId) return;

    let active = true;
    const initializeSchoolId = async () => {
      try {
        const response = await fetch('/api/admin/session');
        if (response.ok) {
          const sessionData = await response.json();
          const sessionSchoolId = sessionData.session?.schoolId;
          if (active && sessionSchoolId) {
            setSchoolIdState(sessionSchoolId);
            return;
          }
        }
      } catch {
        if (active) setError('Could not load the current school session.');
      }

      const localSchoolId = localStorage.getItem('schoolId');
      if (active && localSchoolId) setSchoolIdState(localSchoolId);
      else if (active) {
        setError('Could not identify the school for this audit timeline.');
        setLoading(false);
      }
    };

    void initializeSchoolId();
    return () => { active = false; };
  }, [schoolId]);

  const loadAuditTrail = useCallback(async (offset: number, currentSchoolId: string) => {
    const append = offset > 0;

    try {
      const url = `/api/results/assessment/${encodeURIComponent(assessmentId)}/audits?limit=${pageSize}&offset=${offset}`;
      const response = await fetch(url, {
        headers: { 'x-school-id': currentSchoolId },
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.message || body?.error || 'Unable to load the audit timeline.');
      }

      setError(null);
      const data = await response.json();
      const nextAudits = Array.isArray(data.audits) ? data.audits as AuditEntry[] : [];
      setAudits((current) => append ? [...current, ...nextAudits] : nextAudits);
      setTotalCount(Number.isFinite(data.auditCount) ? data.auditCount : nextAudits.length);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load the audit timeline.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [assessmentId]);

  useEffect(() => {
    if (effectiveSchoolId) {
      void Promise.resolve().then(() => loadAuditTrail(0, effectiveSchoolId));
    }
  }, [effectiveSchoolId, loadAuditTrail]);

  const refreshAuditTrail = () => {
    if (!effectiveSchoolId) return;
    setLoading(true);
    void loadAuditTrail(0, effectiveSchoolId);
  };

  const loadOlderActivity = () => {
    if (!effectiveSchoolId) return;
    setLoadingMore(true);
    void loadAuditTrail(audits.length, effectiveSchoolId);
  };

  const timeline = useMemo(() => getTimelineGroups(audits), [audits]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 p-8 text-sm text-muted">
        <Loader className="h-5 w-5 animate-spin" />
        Loading audit activity…
      </div>
    );
  }

  if (error && audits.length === 0) {
    return (
      <div role="alert" className="flex gap-3 border border-error/20 bg-error/10 p-4 text-sm text-error">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="flex-1">{error}</div>
        <button type="button" onClick={refreshAuditTrail} className="font-semibold underline">
          Retry
        </button>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <div className="border border-border bg-surface p-8 text-center">
        <Clock3 className="mx-auto mb-3 h-8 w-8 text-muted" />
        <p className="font-medium text-foreground">No activity recorded yet</p>
        <p className="mt-1 text-sm text-muted">Changes to scores and result publication will appear here.</p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h2 className="font-semibold text-foreground">Assessment activity</h2>
          <p className="mt-1 text-sm text-muted">Newest activity first. Similar bulk updates are grouped for easier review.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{totalCount.toLocaleString()} recorded actions</Badge>
          <button
            type="button"
            onClick={refreshAuditTrail}
            aria-label="Refresh audit timeline"
            className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted transition hover:bg-background hover:text-foreground"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </header>

      <ol className="space-y-3">
        {timeline.map((group) => {
          const count = group.entries.length;
          const isGrouped = count > 1;
          const label = isGrouped
            ? groupedActionLabels[group.action] ?? actionLabels[group.action] ?? group.action.replace(/_/g, ' ')
            : actionLabels[group.action] ?? group.action.replace(/_/g, ' ').toLowerCase().replace(/^./, (letter) => letter.toUpperCase());
          const changes = group.entries[0].changes ?? {};

          return (
            <li key={group.key} className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start gap-3 p-4 transition-colors hover:bg-background/50 sm:gap-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${actionStyles[group.action] ?? 'border-border bg-background text-muted'}`}>
                    {(() => {
                      const ActionIcon = actionIcons[group.action] ?? History;
                      return <ActionIcon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />;
                    })()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2 font-semibold text-foreground">
                      {label}
                      {isGrouped ? <Badge variant="secondary">{count.toLocaleString()} result updates</Badge> : null}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      By {group.actorName}{group.actorRole ? ` · ${group.actorRole.replace(/_/g, ' ').toLowerCase()}` : ''}
                    </span>
                    <time className="mt-1 block text-xs text-muted" dateTime={group.changedAt}>
                      {format(new Date(group.changedAt), 'MMM d, yyyy · h:mm a')}
                    </time>
                  </span>
                  <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                </summary>

                <div className="border-t border-border bg-background/40 px-4 py-3 sm:px-5">
                  {isGrouped ? (
                    <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                      {group.entries.map((entry) => (
                        <li key={entry.id} className="grid gap-1 py-2 text-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-center">
                          <span className="font-medium text-foreground">{entry.pupilName ?? 'Student record'}</span>
                          <span className="text-muted">{entry.subjectName ?? 'Assessment result'}{entry.admissionNo ? ` · ${entry.admissionNo}` : ''}</span>
                          <span className="text-xs text-muted">
                            {Object.entries(entry.changes ?? {})
                              .filter(([key]) => key !== 'timestamp' && key !== 'operation')
                              .map(([key, value]) => `${getChangeLabel(key)}: ${formatChangeValue(value)}`)
                              .join(' · ') || 'No field details supplied'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      {group.entries[0].pupilName ? (
                        <p className="mb-3 text-sm font-medium text-foreground">
                          {group.entries[0].pupilName}
                          {group.entries[0].admissionNo ? ` · ${group.entries[0].admissionNo}` : ''}
                          {group.entries[0].subjectName ? ` · ${group.entries[0].subjectName}` : ''}
                        </p>
                      ) : null}
                      {Object.keys(changes).length > 0 ? (
                        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                          {Object.entries(changes)
                            .filter(([key]) => key !== 'timestamp' && key !== 'operation')
                            .map(([key, value]) => (
                              <div key={key} className="flex justify-between gap-3 border-b border-border/70 pb-1">
                                <dt className="text-muted">{getChangeLabel(key)}</dt>
                                <dd className="font-medium text-foreground">{formatChangeValue(value)}</dd>
                              </div>
                            ))}
                        </dl>
                      ) : (
                        <p className="text-sm text-muted">No additional change details were recorded.</p>
                      )}
                    </>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      {error ? <p role="alert" className="text-sm text-error">{error}</p> : null}
      {audits.length < totalCount ? (
        <div className="flex justify-center">
          <button
            type="button"
            disabled={loadingMore}
            onClick={loadOlderActivity}
            className="inline-flex min-h-10 items-center gap-2 border border-border bg-surface px-4 text-sm font-semibold text-foreground transition hover:bg-background disabled:opacity-60"
          >
            {loadingMore ? <Loader className="h-4 w-4 animate-spin" /> : null}
            {loadingMore ? 'Loading activity…' : `Load older activity (${(totalCount - audits.length).toLocaleString()} remaining)`}
          </button>
        </div>
      ) : null}
    </section>
  );
}

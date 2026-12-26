'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
} from 'lucide-react';
import { getBackendUrl } from '@/lib/backend-url';

interface AttendanceClass {
  id: string;
  name: string;
  studentCount: number;
}

interface SummaryStudent {
  id: string;
  firstName: string;
  lastName: string;
  admissionNo: string;
  attendance: Record<string, { status: string } | undefined>;
}

const SUMMARY_STATUS: Record<string, { letter: string; label: string; color: string }> = {
  PRESENT: { letter: 'P', label: 'Present', color: 'bg-emerald-100 text-emerald-800' },
  ABSENT: { letter: 'A', label: 'Absent', color: 'bg-red-100 text-red-800' },
  LATE: { letter: 'L', label: 'Late', color: 'bg-amber-100 text-amber-800' },
  EXCUSED: { letter: 'E', label: 'Excused', color: 'bg-sky-100 text-sky-800' },
  NOT_MARKED: { letter: '—', label: 'Not marked', color: 'bg-background text-muted' },
};

function dateString(date: Date) {
  return date.toISOString().split('T')[0];
}

function weekForDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  const day = date.getUTCDay();
  date.setUTCDate(date.getUTCDate() - (day === 0 ? 6 : day - 1));
  const end = new Date(date);
  end.setUTCDate(end.getUTCDate() + 6);
  return { start: dateString(date), end: dateString(end) };
}

function useAccessibleSheet(open: boolean, onClose: () => void, dialogRef: React.RefObject<HTMLElement | null>) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    let scrollContainer = dialogRef.current?.parentElement ?? null;
    while (scrollContainer && scrollContainer !== document.body) {
      const overflowY = window.getComputedStyle(scrollContainer).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll') break;
      scrollContainer = scrollContainer.parentElement;
    }
    const previousScrollOverflow = scrollContainer?.style.overflowY ?? '';
    document.body.style.overflow = 'hidden';
    if (scrollContainer && scrollContainer !== document.body) scrollContainer.style.overflowY = 'hidden';
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('[data-sheet-close]')?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (scrollContainer && scrollContainer !== document.body) scrollContainer.style.overflowY = previousScrollOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [dialogRef, open]);
}

export function AttendanceClassSheet({
  open,
  classes,
  selectedClass,
  onSelect,
  onClose,
}: {
  open: boolean;
  classes: AttendanceClass[];
  selectedClass: string;
  onSelect: (classId: string) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLElement>(null);
  useAccessibleSheet(open, onClose, dialogRef);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end bg-black/45" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="attendance-class-sheet-title"
        tabIndex={-1}
        className="max-h-[85dvh] w-full overflow-y-auto rounded-t-xl border border-border bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3 shadow-xl outline-none"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" aria-hidden="true" />
        <div className="mb-3 flex items-center justify-between">
          <div>
              <h2 id="attendance-class-sheet-title" className="text-lg font-semibold text-foreground">Choose a class</h2>
          </div>
            <button type="button" data-sheet-close onClick={onClose} aria-label="Close class selection" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-2">
          {classes.map((teacherClass) => {
            const isSelected = teacherClass.id === selectedClass;
            return (
              <button
                key={teacherClass.id}
                type="button"
                onClick={() => onSelect(teacherClass.id)}
                aria-pressed={isSelected}
                className={`flex min-h-12 w-full items-center justify-between border px-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${isSelected ? 'border-brand bg-brand-light text-brand' : 'border-border bg-surface text-foreground hover:bg-background'}`}
              >
                <span>
                  <span className="block text-sm font-semibold">{teacherClass.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{teacherClass.studentCount} students</span>
                </span>
                {isSelected ? <Check className="h-5 w-5" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function AttendanceSummarySheet({
  open,
  classes,
  initialClassId,
  initialDate,
  onClose,
}: {
  open: boolean;
  classes: AttendanceClass[];
  initialClassId: string;
  initialDate: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLElement>(null);
  const [classId, setClassId] = useState(initialClassId);
  const [startDate, setStartDate] = useState(() => weekForDate(initialDate).start);
  const [endDate, setEndDate] = useState(() => weekForDate(initialDate).end);
  const [students, setStudents] = useState<SummaryStudent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useAccessibleSheet(open, onClose, dialogRef);

  useEffect(() => {
    if (!open) return;
    const range = weekForDate(initialDate);
    setClassId(initialClassId || classes[0]?.id || '');
    setStartDate(range.start);
    setEndDate(range.end);
  }, [classes, initialClassId, initialDate, open]);

  useEffect(() => {
    if (!open || !classId || !startDate || !endDate) return;
    let active = true;

    async function loadSummary() {
      setLoading(true);
      setError(null);
      try {
        const backendUrl = getBackendUrl();
        const params = new URLSearchParams({ classId, startDate, endDate });
        const response = await fetch(`${backendUrl}/api/teacher/attendance/summary?${params}`, {
          credentials: 'include',
        });
        if (!response.ok) throw new Error('Failed to load attendance summary.');
        const data = await response.json();
        if (active) setStudents(Array.isArray(data.students) ? data.students : []);
      } catch (reason: unknown) {
        if (active) {
          setStudents([]);
          setError(reason instanceof Error ? reason.message : 'Failed to load attendance summary.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSummary();
    return () => {
      active = false;
    };
  }, [classId, endDate, open, startDate]);

  const dateRange = useMemo(() => {
    if (!startDate || !endDate) return [];
    const current = new Date(`${startDate}T00:00:00.000Z`);
    const end = new Date(`${endDate}T00:00:00.000Z`);
    const dates: Date[] = [];
    while (current <= end) {
      dates.push(new Date(current));
      current.setUTCDate(current.getUTCDate() + 1);
    }
    return dates;
  }, [endDate, startDate]);

  const stats = useMemo(() => {
    const counts = { PRESENT: 0, ABSENT: 0, LATE: 0, EXCUSED: 0, NOT_MARKED: 0 };
    students.forEach((student) => dateRange.forEach((date) => {
      const status = student.attendance[dateString(date)]?.status;
      if (status && status in counts) counts[status as keyof typeof counts]++;
      else counts.NOT_MARKED++;
    }));
    return counts;
  }, [dateRange, students]);

  const moveWeek = (direction: -1 | 1) => {
    const nextStart = new Date(`${startDate}T00:00:00.000Z`);
    nextStart.setUTCDate(nextStart.getUTCDate() + direction * 7);
    const nextEnd = new Date(nextStart);
    nextEnd.setUTCDate(nextEnd.getUTCDate() + 6);
    setStartDate(dateString(nextStart));
    setEndDate(dateString(nextEnd));
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Admission No', ...dateRange.map((date) => date.toLocaleDateString('en-GB', { timeZone: 'UTC' }))];
    const rows = students.map((student) => [
      `${student.firstName} ${student.lastName}`.trim(),
      student.admissionNo || '-',
      ...dateRange.map((date) => SUMMARY_STATUS[student.attendance[dateString(date)]?.status || 'NOT_MARKED']?.label || 'Not marked'),
    ]);
    const csv = [
      [`${startDate} - ${endDate}`],
      [],
      headers,
      ...rows,
      [],
      ['Summary', 'Count'],
      ['Present', stats.PRESENT],
      ['Absent', stats.ABSENT],
      ['Late', stats.LATE],
      ['Excused', stats.EXCUSED],
      ['Unmarked', stats.NOT_MARKED],
    ]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const anchor = document.createElement('a');
    anchor.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    anchor.download = `attendance-${startDate}-to-${endDate}.csv`;
    anchor.click();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end bg-black/45" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="attendance-summary-sheet-title"
        tabIndex={-1}
        className="flex max-h-[94dvh] w-full flex-col rounded-t-xl border border-border bg-background shadow-xl outline-none"
      >
        <header className="shrink-0 border-b border-border bg-surface px-4 pb-3 pt-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 id="attendance-summary-sheet-title" className="truncate text-lg font-semibold text-foreground">Attendance summary</h2>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {students.length > 0 ? (
                <button type="button" onClick={exportToCSV} aria-label="Export attendance summary CSV" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand hover:bg-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                  <Download className="h-5 w-5" />
                </button>
              ) : null}
              <button type="button" data-sheet-close onClick={onClose} aria-label="Close attendance summary" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <section className="border border-border bg-surface p-3">
            <label className="block text-xs font-semibold text-foreground">
              Class
              <select value={classId} onChange={(event) => setClassId(event.target.value)} className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/10">
                <option value="">Select a class</option>
                {classes.map((teacherClass) => <option key={teacherClass.id} value={teacherClass.id}>{teacherClass.name}</option>)}
              </select>
            </label>
            <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
              <label className="min-w-0 text-xs font-semibold text-foreground">
                From
                <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="mt-1.5 h-10 w-full min-w-0 rounded-md border border-border bg-background px-2 text-sm text-foreground focus:border-brand focus:outline-none" />
              </label>
              <label className="min-w-0 text-xs font-semibold text-foreground">
                To
                <input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="mt-1.5 h-10 w-full min-w-0 rounded-md border border-border bg-background px-2 text-sm text-foreground focus:border-brand focus:outline-none" />
              </label>
              <div className="flex justify-end gap-1 sm:justify-start">
                <button type="button" onClick={() => moveWeek(-1)} aria-label="Previous week" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"><ChevronLeft className="h-4 w-4" /></button>
                <button type="button" onClick={() => moveWeek(1)} aria-label="Next week" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          </section>

          {error ? <div role="alert" className="border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800">{error}</div> : null}

          <section aria-label="Attendance totals" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Object.entries(SUMMARY_STATUS).map(([key, status]) => (
              <div key={key} className="border border-border bg-surface px-3 py-2.5">
                <p className="text-xs text-muted">{status.label}</p>
                <p className="mt-0.5 text-lg font-semibold text-foreground">{stats[key as keyof typeof stats]}</p>
              </div>
            ))}
          </section>

          <section className="border border-border bg-surface p-3">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Student-by-day summary</h3>
                <p className="mt-0.5 text-xs text-muted">{students.length} students · {dateRange.length} days</p>
              </div>
              {loading ? <span className="text-xs text-muted" role="status">Loading…</span> : null}
            </div>

            {students.length ? (
              <div className="divide-y divide-border">
                {students.map((student) => (
                  <article key={student.id} className="py-3 first:pt-3 last:pb-1">
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{`${student.firstName} ${student.lastName}`.trim()}</p>
                        <p className="mt-0.5 truncate text-xs text-muted">{student.admissionNo || 'No admission number'}</p>
                      </div>
                      <div className="flex shrink-0 gap-1" aria-label="Attendance totals for this student">
                        {(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED'] as const).map((key) => {
                          const count = dateRange.filter((date) => student.attendance[dateString(date)]?.status === key).length;
                          return count ? <span key={key} className={`rounded-md px-1.5 py-1 text-[10px] font-semibold ${SUMMARY_STATUS[key].color}`}>{count}{SUMMARY_STATUS[key].letter}</span> : null;
                        })}
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {dateRange.map((date) => {
                        const day = dateString(date);
                        const status = SUMMARY_STATUS[student.attendance[day]?.status || 'NOT_MARKED'] || SUMMARY_STATUS.NOT_MARKED;
                        return (
                          <div key={day} className="flex min-w-0 items-center justify-between gap-1 bg-background px-2 py-1.5 text-[10px]">
                            <span className="truncate text-muted">{date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', timeZone: 'UTC' })}</span>
                            <span aria-label={status.label} title={status.label} className={`inline-flex h-6 w-6 shrink-0 items-center justify-center font-bold ${status.color}`}>{status.letter}</span>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            ) : !loading && !error ? (
              <div className="py-8 text-center">
                <CalendarDays className="mx-auto h-8 w-8 text-muted" />
                <p className="mt-2 text-sm font-semibold text-foreground">No attendance data available</p>
                <p className="mt-1 text-xs text-muted">Try another class or date range.</p>
              </div>
            ) : null}
          </section>

          <div className="flex flex-wrap gap-x-4 gap-y-2 px-1 text-xs text-muted" aria-label="Attendance legend">
            {Object.entries(SUMMARY_STATUS).map(([key, status]) => (
              <span key={key} className="inline-flex items-center gap-1.5"><span className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-bold ${status.color}`}>{status.letter}</span>{status.label}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
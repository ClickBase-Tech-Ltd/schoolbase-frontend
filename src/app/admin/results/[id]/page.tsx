"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, use } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table2, AlertCircle, ArrowRightLeft, Pencil, Save, X } from "lucide-react";
import { AssessmentSetupWizard } from "@/components/admin/assessment-setup-wizard";
import AdminSkeleton from "@/components/ui/skeleton";
import { AssessmentActionsPanel } from "@/components/admin/assessment-actions-panel";
import { ClassStatistics } from "@/components/admin/class-statistics";
import { AuditTrail } from "@/components/admin/audit-trail";
import { AdminReportsTab } from "@/components/admin/admin-reports-tab";
import { ErrorModal } from "@/components/ui/error-modal";

interface Assessment {
  id: string;
  name: string;
  schoolId: string;
  phase: string;
  status: string;
  componentData?: string | null;
  publishedAt?: string;
  resultAccessSettings?: {
    enabled: boolean;
    allowAdministrativeOverride: boolean;
    canManageOverrides?: boolean;
    canViewFeeBalances?: boolean;
    currency: string;
  };
  term: {
    id?: string;
    name: string;
    sortOrder?: number;
    academicYear?: {
      id: string;
      name: string;
      isCurrent: boolean;
    } | null;
  };
  classId?: string | null;
  class?: {
    id: string;
    name: string;
    arm?: string | null;
    phase: string;
  } | null;
  results: Array<{
    classId?: string | null;
    pupilId: string;
    subjectId?: string | null;
    caScore: number | null;
    testScore: number | null;
    examScore: number | null;
    totalScore: number | null;
    scores?: string | null;
    grade: string | null;
    classPosition?: number | null;
    participationStatus?: "ENROLLED" | "NOT_TAKING";
    resultAccess?: {
      status: "ACCESSIBLE" | "RESTRICTED_OUTSTANDING_FEES" | "ACCESSIBLE_ADMIN_OVERRIDE";
      outstandingBalance: number | null;
      activeOverride: { id: string; reason: string; administratorId: string; grantedAt: string } | null;
    };
    lockedAt?: string | null;
    pupil: {
      id: string;
      firstName: string;
      lastName: string;
      admissionNo?: string;
      isActive?: boolean;
      status?: string | null;
      class?: {
        id: string;
        name: string;
        arm?: string | null;
        phase?: string | null;
      } | null;
    };
    subjectRef?: {
      id?: string | null;
      name?: string | null;
    } | null;
    subject?: string | null;
  }>;
  thirdTermHistory?: {
    terms: Array<{ id: string; name: string; sortOrder: number }>;
    entries: Array<{
      pupilId: string;
      pupilName: string;
      admissionNo?: string | null;
      isInactive: boolean;
      subjectId: string | null;
      subjectName: string;
      terms: Array<{
        termId: string;
        termName: string;
        sortOrder: number;
        totalScore: number | null;
        examScore: number | null;
      }>;
    }>;
  } | null;
  _count: { results: number };
  participationClasses?: Array<{
    id: string;
    name: string;
    arm?: string | null;
    pupils: Array<{ id: string; firstName: string; lastName: string; admissionNo?: string | null }>;
    subjectClasses: Array<{
      subjectId: string;
      isElective: boolean;
      subject: { id: string; name: string };
    }>;
  }>;
}

interface SubjectScore {
  subjectId: string;
  totalScore: number | null;
  participationStatus?: "ENROLLED" | "NOT_TAKING";
  partialScores: Array<{ name: string; score: number; maxScore: number }>;
}

interface ScoreComponent {
  id: string;
  name: string;
  maxScore: number;
  sortOrder?: number;
}

function getAssessmentComponents(componentData?: string | null): ScoreComponent[] {
  if (componentData) {
    try {
      const parsed: unknown = JSON.parse(componentData);
      if (
        parsed &&
        typeof parsed === "object" &&
        "components" in parsed &&
        Array.isArray(parsed.components)
      ) {
        const components = parsed.components.filter(
          (component): component is ScoreComponent =>
            !!component &&
            typeof component === "object" &&
            "id" in component &&
            typeof component.id === "string" &&
            "name" in component &&
            typeof component.name === "string" &&
            "maxScore" in component &&
            typeof component.maxScore === "number"
        );
        if (components.length > 0) {
          return [...components].sort(
            (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
          );
        }
      }
    } catch {
      // Fall back to the standard score components for legacy assessments.
    }
  }

  return [
    { id: "ca", name: "CA", maxScore: 20, sortOrder: 1 },
    { id: "test", name: "Test", maxScore: 20, sortOrder: 2 },
    { id: "exam", name: "Exam", maxScore: 60, sortOrder: 3 },
  ];
}

function getPartialScores(
  result: Assessment["results"][number],
  components: ScoreComponent[]
): Array<{ name: string; score: number; maxScore: number }> {
  let savedScores: Record<string, unknown> = {};
  if (result.scores) {
    try {
      const parsed: unknown = JSON.parse(result.scores);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        savedScores = parsed as Record<string, unknown>;
      }
    } catch {
      savedScores = {};
    }
  }

  const rawScores = [result.caScore, result.testScore, result.examScore];
  return components.flatMap((component, index) => {
    const savedScore = savedScores[component.id];
    const id = component.id.toLowerCase();
    const name = component.name.toLowerCase();
    const rawIndex =
      id.includes("ca") || name.includes("ca") || name.includes("continuous")
        ? 0
        : id.includes("test") || name.includes("test")
          ? 1
          : id.includes("exam") || name.includes("exam")
            ? 2
            : index;
    const score =
      typeof savedScore === "number" && Number.isFinite(savedScore)
        ? savedScore
        : rawScores[rawIndex];

    return typeof score === "number" && Number.isFinite(score)
      ? [{ name: component.name, score, maxScore: component.maxScore }]
      : [];
  });
}

interface PupilBroadsheetRow {
  pupilId: string;
  name: string;
  isInactive: boolean;
  admissionNo?: string;
  className?: string;
  subjectScores: SubjectScore[];
  resultAccess?: Assessment["results"][number]["resultAccess"];
  total: number | null;
  average: number | null;
  grade: string | null;
}

interface ClassBroadsheetGroup {
  classId: string;
  className: string;
  subjects: Array<{ subjectId: string; subjectName: string }>;
  pupils: PupilBroadsheetRow[];
  subjectStats: Array<{ subjectId: string; avg: number | null }>;
  classAverage: number | null;
  positionMap: Record<string, number>;
}

function resolveResultTotal(result: {
  caScore: number | null;
  testScore: number | null;
  examScore: number | null;
  totalScore: number | null;
}) {
  return result.totalScore;
}

function resolveGrade(average: number | null) {
  if (average === null) return null;
  if (average >= 70) return "A";
  if (average >= 60) return "B";
  if (average >= 50) return "C";
  if (average >= 45) return "D";
  if (average >= 40) return "E";
  return "F";
}

export default function AssessmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [isEditingAssessmentName, setIsEditingAssessmentName] = useState(false);
  const [assessmentNameDraft, setAssessmentNameDraft] = useState("");
  const [isSavingAssessmentName, setIsSavingAssessmentName] = useState(false);
  const [assessmentNameError, setAssessmentNameError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showSetupWizard, setShowSetupWizard] = useState(false);
  const [broadsheetGroups, setBroadsheetGroups] = useState<ClassBroadsheetGroup[]>([]);
  const [historicalTotalsInput, setHistoricalTotalsInput] = useState<Record<string, string>>({});
  const [isSavingHistoricalTotals, setIsSavingHistoricalTotals] = useState(false);
  const [historicalTotalsError, setHistoricalTotalsError] = useState<string | null>(null);
  const [historicalTotalsSuccess, setHistoricalTotalsSuccess] = useState<string | null>(null);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveModalType, setSaveModalType] = useState<"success" | "error">("success");
  const [saveModalTitle, setSaveModalTitle] = useState("Historical totals saved");
  const [saveModalMessage, setSaveModalMessage] = useState("");
  const [participationSavingKey, setParticipationSavingKey] = useState<string | null>(null);
  const [participationFeedback, setParticipationFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [workflowRevision, setWorkflowRevision] = useState(0);
  const [resultAccessFilter, setResultAccessFilter] = useState("ALL");
  const [overrideTarget, setOverrideTarget] = useState<{
    studentId: string;
    studentName: string;
    action: "GRANT" | "REVOKE";
    overrideId?: string;
  } | null>(null);
  const [overrideReason, setOverrideReason] = useState("");
  const [overrideSaving, setOverrideSaving] = useState(false);
  const [overrideError, setOverrideError] = useState<string | null>(null);

  const fetchAssessment = async (): Promise<boolean> => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/results/${id}`);
      if (!response.ok) throw new Error("Failed to fetch assessment");
      const data = await response.json();
      setAssessment(data);
      setError(null);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessment();
  }, [id]);

  const saveAssessmentName = async () => {
    if (!assessment) return;
    const name = assessmentNameDraft.trim();
    if (!name) {
      setAssessmentNameError("Enter an assessment name.");
      return;
    }

    setIsSavingAssessmentName(true);
    setAssessmentNameError(null);
    try {
      const response = await fetch(`/api/admin/assessments/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 409) {
          if (!(await fetchAssessment())) {
            throw new Error("The assessment could not be renamed, and its latest state could not be loaded. Reload the page before continuing.");
          }
        }
        throw new Error(data.error || "Failed to rename assessment.");
      }

      setAssessment((current) => current ? { ...current, name: data.name } : current);
      setIsEditingAssessmentName(false);
    } catch (err) {
      setAssessmentNameError(err instanceof Error ? err.message : "Failed to rename assessment.");
    } finally {
      setIsSavingAssessmentName(false);
    }
  };

  useEffect(() => {
    if (!assessment) return;

    const components = getAssessmentComponents(assessment.componentData);
    const inputValues: Record<string, string> = {};
    assessment.thirdTermHistory?.entries.forEach((entry) => {
      entry.terms.forEach((termRow) => {
        if (termRow.totalScore === null) {
          const subjectKey = entry.subjectId ? `id:${entry.subjectId}` : `name:${entry.subjectName}`;
          const inputKey = `${entry.pupilId}|||${subjectKey}|||${termRow.termId}`;
          inputValues[inputKey] = '';
        }
      });
    });

    const groups = new Map<
      string,
      {
        classId: string;
        className: string;
        subjects: Map<string, string>;
        pupils: Map<
          string,
          {
            pupilId: string;
            name: string;
            isInactive: boolean;
            admissionNo?: string;
            className?: string;
            resultAccess?: typeof assessment.results[number]["resultAccess"];
            resultsBySubject: Map<string, typeof assessment.results[number]>;
          }
        >;
      }
    >();

    assessment.results.forEach((result) => {
      const className = result.pupil.class
        ? `${result.pupil.class.name}${result.pupil.class.arm ? ` ${result.pupil.class.arm}` : ''}`
        : 'Class not assigned';
      const classId = result.pupil.class?.id ?? result.classId ?? `unassigned:${className}`;

      const subjectId = result.subjectRef?.id ?? null;
      const subjectName = result.subjectRef?.name || result.subject || 'General';
      const subjectKey = subjectId ? `id:${subjectId}` : `name:${subjectName}`;
      const isInactive =
        result.pupil.isActive === false || result.pupil.status?.trim().toUpperCase() === 'INACTIVE';

      const group = groups.get(classId) ?? {
        classId,
        className,
        subjects: new Map(),
        pupils: new Map(),
      };

      if (!group.subjects.has(subjectKey)) {
        group.subjects.set(subjectKey, subjectName);
      }

      const pupil = group.pupils.get(result.pupilId) ?? {
        pupilId: result.pupilId,
        name: `${result.pupil.lastName} ${result.pupil.firstName}`.trim(),
        isInactive,
        admissionNo: result.pupil.admissionNo ?? undefined,
        className,
        resultAccess: result.resultAccess,
        resultsBySubject: new Map(),
      };

      pupil.resultsBySubject.set(subjectKey, result);
      group.pupils.set(result.pupilId, pupil);
      groups.set(classId, group);
    });

    const classGroups = Array.from(groups.values())
      .map((group) => {
        const subjects = Array.from(group.subjects.entries())
          .map(([subjectId, subjectName]) => ({ subjectId, subjectName }))
          .sort((a, b) => a.subjectName.localeCompare(b.subjectName));

        const pupils = Array.from(group.pupils.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((pupil) => {
            const subjectScores = subjects.map((subject) => {
              const result = pupil.resultsBySubject.get(subject.subjectId);
              return {
                subjectId: subject.subjectId,
                totalScore: result && result.participationStatus !== "NOT_TAKING" ? resolveResultTotal(result) : null,
                participationStatus: result?.participationStatus,
                partialScores: result ? getPartialScores(result, components) : [],
              };
            });

            const classSubjectPolicy = assessment.participationClasses
              ?.find((classRecord) => classRecord.id === group.classId)
              ?.subjectClasses;
            const coreTotals = subjectScores
              .filter((score) => !classSubjectPolicy?.some((assignment) =>
                assignment.isElective && (
                  score.subjectId === `id:${assignment.subjectId}` ||
                  score.subjectId === `name:${assignment.subject.name}`
                )
              ))
              .map((score) => score.totalScore)
              .filter((value): value is number => value !== null);

            const total = coreTotals.length > 0 ? coreTotals.reduce((sum, value) => sum + value, 0) : null;
            const average = coreTotals.length > 0 ? total! / coreTotals.length : null;

            return {
              pupilId: pupil.pupilId,
              name: pupil.name,
              isInactive: pupil.isInactive,
              admissionNo: pupil.admissionNo,
              className: pupil.className,
              resultAccess: pupil.resultAccess,
              subjectScores,
              total,
              average,
              grade: resolveGrade(average),
            };
          });

        const sortedByAverage = [...pupils]
          .filter((row) => row.average !== null)
          .sort((a, b) => (b.average ?? 0) - (a.average ?? 0));

        const positionMap: Record<string, number> = {};
        let currentPosition = 1;
        let lastAverage: number | null = null;

        sortedByAverage.forEach((row, index) => {
          if (lastAverage === null || row.average !== lastAverage) {
            currentPosition = index + 1;
            lastAverage = row.average;
          }
          positionMap[row.pupilId] = currentPosition;
        });

        const subjectStats = subjects.map((subject) => {
          const values = pupils
            .map((row) => row.subjectScores.find((score) => score.subjectId === subject.subjectId)?.totalScore ?? null)
            .filter((value): value is number => value !== null);

          return {
            subjectId: subject.subjectId,
            avg: values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : null,
          };
        });

        const classAverageValues = pupils.map((row) => row.average).filter((value): value is number => value !== null);
        const classAverage =
          classAverageValues.length > 0
            ? classAverageValues.reduce((sum, value) => sum + value, 0) / classAverageValues.length
            : null;

        return {
          classId: group.classId,
          className: group.className,
          subjects,
          pupils,
          subjectStats,
          classAverage,
          positionMap,
        };
      })
      .sort((a, b) => a.className.localeCompare(b.className));

    setBroadsheetGroups(classGroups);
    setHistoricalTotalsInput(inputValues);

  }, [assessment]);

  const handleApprove = async () => {
    if (!assessment) return;
    setActionLoading(true);

    try {
      const response = await fetch(`/api/admin/assessments/${id}/approve`, {
        method: "POST",
      });

      if (!response.ok) throw new Error("Failed to approve");
      const updated = await response.json();
      setAssessment(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to approve");
    } finally {
      setActionLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!assessment) return;
    setActionLoading(true);

    try {
      const response = await fetch(`/api/admin/assessments/${id}/publish`, {
        method: "POST",
      });

      if (!response.ok) throw new Error("Failed to publish");
      const updated = await response.json();
      setAssessment(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to publish");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReturnDraft = async () => {
    if (!assessment) return;
    setActionLoading(true);

    try {
      const response = await fetch(`/api/admin/assessments/${id}/return-draft`, {
        method: "POST",
      });

      if (!response.ok) throw new Error("Failed to return to draft");
      const updated = await response.json();
      setAssessment(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to return to draft");
    } finally {
      setActionLoading(false);
    }
  };

  const updateElectivePolicy = async (classId: string, subjectId: string, isElective: boolean) => {
    const key = `${classId}:${subjectId}:policy`;
    setParticipationSavingKey(key);
    setParticipationFeedback(null);
    try {
      const response = await fetch(`/api/admin/assessments/${id}/subject-class-policy`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, subjectId, isElective }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to update the subject policy.");
      if (!(await fetchAssessment())) {
        throw new Error("The subject policy was saved, but the assessment could not be refreshed. Reload the page before continuing.");
      }
      setWorkflowRevision((revision) => revision + 1);
      setParticipationFeedback({
        type: "success",
        message: `${data.isElective ? "Elective" : "Core"} subject policy saved for this class. This curriculum setting applies to future assessments too.`,
      });
    } catch (policyError) {
      setParticipationFeedback({
        type: "error",
        message: policyError instanceof Error ? policyError.message : "Unable to update the subject policy.",
      });
    } finally {
      setParticipationSavingKey(null);
    }
  };

  const updateSubjectParticipation = async (
    classId: string,
    pupilId: string,
    subjectId: string,
    participationStatus: "ENROLLED" | "NOT_TAKING",
  ) => {
    const key = `${classId}:${subjectId}:${pupilId}`;
    setParticipationSavingKey(key);
    setParticipationFeedback(null);
    try {
      const response = await fetch(`/api/admin/assessments/${id}/subject-participation`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, pupilId, subjectId, participationStatus }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to update subject participation.");
      if (!(await fetchAssessment())) {
        throw new Error("Participation was saved, but the assessment could not be refreshed. Reload the page before continuing.");
      }
      setWorkflowRevision((revision) => revision + 1);
      setParticipationFeedback({
        type: "success",
        message: participationStatus === "NOT_TAKING"
          ? "The pupil is recorded as not taking this elective. This is not treated as a zero score."
          : "The pupil is recorded as taking this subject. A result row is ready for marks.",
      });
    } catch (participationError) {
      setParticipationFeedback({
        type: "error",
        message: participationError instanceof Error ? participationError.message : "Unable to update subject participation.",
      });
    } finally {
      setParticipationSavingKey(null);
    }
  };

  const handleHistoricalTotalChange = (key: string, value: string) => {
    setHistoricalTotalsInput((current) => ({
      ...current,
      [key]: value,
    }));
    if (historicalTotalsSuccess) {
      setHistoricalTotalsSuccess(null);
    }
  };

  const saveHistoricalTotals = async () => {
    if (!assessment) return;
    setIsSavingHistoricalTotals(true);
    setHistoricalTotalsError(null);
    setHistoricalTotalsSuccess(null);

    try {
      const academicYearId = assessment.term.academicYear?.id;
      const classId = assessment.classId ?? assessment.results[0]?.pupil.class?.id;
      if (!academicYearId || !classId) {
        setHistoricalTotalsError('Cannot save historical totals without an academic year and class.');
        return;
      }

      const payload = Object.entries(historicalTotalsInput)
        .filter(([, value]) => value.trim() !== '')
        .map(([key, value]) => {
          const [pupilId, subjectKey, termId] = key.split('|||');
          const subjectId = subjectKey?.startsWith('id:') ? subjectKey.substring(3) : null;
          const subject = subjectId ? null : subjectKey?.startsWith('name:') ? subjectKey.substring(5) : subjectKey;
          const parsedScore = Number(value);

          return {
            academicYearId,
            termId,
            classId,
            studentId: pupilId,
            subjectId,
            subject,
            schoolId: assessment.schoolId,
            totalScore: Number.isNaN(parsedScore) ? 0 : parsedScore,
          };
        });

      if (payload.length === 0) {
        setHistoricalTotalsError('Enter at least one historical total to save.');
        return;
      }

      const response = await fetch('/api/admin/results/historical-totals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-school-id': assessment.schoolId,
        },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.error || 'Failed to save historical totals');
      }

      await fetchAssessment();
      setHistoricalTotalsError(null);
      setHistoricalTotalsSuccess(`Saved ${payload.length} historical total${payload.length === 1 ? '' : 's'} successfully.`);
      setSaveModalType("success");
      setSaveModalTitle("Historical totals saved");
      setSaveModalMessage(`Saved ${payload.length} historical total${payload.length === 1 ? '' : 's'} successfully for this assessment.`);
      setSaveModalOpen(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save historical totals';
      setHistoricalTotalsError(message);
      setSaveModalType("error");
      setSaveModalTitle("Save failed");
      setSaveModalMessage(message);
      setSaveModalOpen(true);
    } finally {
      setIsSavingHistoricalTotals(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <AdminSkeleton />
      </div>
    );
  }

  if (error || !assessment) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4">
        <Link href="/admin/results" className="text-sm font-medium text-brand hover:underline">
          ← Results
        </Link>
        <div className="mt-4 rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-muted">{error || "Assessment not found"}</p>
        </div>
      </div>
    );
  }

  const reportSectionsClassNames = new Map<string, string>();
  assessment.results.forEach((result) => {
    if (result.pupil.class?.id && result.pupil.class.phase === assessment.phase) {
      reportSectionsClassNames.set(
        result.pupil.class.id,
        `${result.pupil.class.name}${result.pupil.class.arm ? ` ${result.pupil.class.arm}` : ""}`,
      );
    }
  });
  if (assessment.class?.phase === assessment.phase && !reportSectionsClassNames.has(assessment.class.id)) {
    reportSectionsClassNames.set(
      assessment.class.id,
      `${assessment.class.name}${assessment.class.arm ? ` ${assessment.class.arm}` : ""}`,
    );
  }
  const reportSectionsClasses = Array.from(reportSectionsClassNames, ([classId, name]) => ({ classId, name }));
  const reportSectionsTermId = assessment.term.id;
  const pupils = Array.from(
    new Map(assessment.results
      .filter((result) => result.participationStatus !== "NOT_TAKING")
      .map((r) => [r.pupil.id, r.pupil])).values()
  );
  const reportPupils = pupils.map((pupil) => ({
    ...pupil,
    name: `${pupil.lastName} ${pupil.firstName}`.trim(),
    isInactive: pupil.isActive === false || pupil.status?.trim().toUpperCase() === 'INACTIVE',
  }));
  const isConfigured = Boolean(assessment.componentData);
  const assessmentComponents = getAssessmentComponents(assessment.componentData);
  const rowsWithScores = assessment.results.filter(
    (result) =>
      resolveResultTotal(result) !== null ||
      getPartialScores(result, assessmentComponents).length > 0
  ).length;
  const rowsWithCompleteScores = assessment.results.filter(
    (result) => resolveResultTotal(result) !== null
  ).length;

  const deriveWorkflowState = (assessment: Assessment) => {
    if (!isConfigured) return 'DRAFT';

    const results = assessment.results;
    const hasScores = results.some((r) => r.totalScore !== null && r.totalScore !== undefined);
    const hasGrades = results.some((r) => r.grade !== null && r.grade !== undefined);
    const hasPositions = results.some((r) => r.classPosition !== null && r.classPosition !== undefined);
    const hasLockedResults = results.some((r) => r.lockedAt !== null && r.lockedAt !== undefined);

    if (assessment.status === 'PUBLISHED') return 'PUBLISHED';
    if (hasLockedResults) return 'LOCKED';
    if (!hasScores) return 'CONFIGURED';
    if (!hasGrades) return 'SCORED';
    if (!hasPositions) return 'GRADED';
    return 'POSITIONED';
  };

  const workflowState = deriveWorkflowState(assessment);
  const isThirdTerm = assessment.term?.sortOrder === 3;
  const canShowThirdTermHistory = isThirdTerm && Boolean(assessment.thirdTermHistory?.terms?.length);
  const currentResultLookup = new Map<string, (typeof assessment.results)[number]>();

  assessment.results.forEach((result) => {
    const subjectId = result.subjectRef?.id ?? null;
    const subjectName = result.subjectRef?.name || result.subject || 'General';
    const subjectKey = subjectId ? `id:${subjectId}` : `name:${subjectName}`;
    currentResultLookup.set(`${result.pupilId}|||${subjectKey}`, result);
  });

  const thirdTermResultRows = (assessment.thirdTermHistory?.entries ?? []).map((row) => {
    const subjectKey = row.subjectId ? `id:${row.subjectId}` : `name:${row.subjectName}`;
    const currentResult = currentResultLookup.get(`${row.pupilId}|||${subjectKey}`);

    return {
      ...row,
      currentResult,
      firstTerm: row.terms.find((term) => term.sortOrder === 1) ?? null,
      secondTerm: row.terms.find((term) => term.sortOrder === 2) ?? null,
      thirdTermCa: currentResult?.caScore ?? null,
      thirdTermExam: currentResult?.examScore ?? null,
      thirdTermTotal: currentResult ? resolveResultTotal(currentResult) : null,
    };
  });
  const canEditHistorical = assessment.status !== 'PUBLISHED';
  const hasMissingHistoricalTotals = thirdTermResultRows.some(
    (row) => row.firstTerm?.totalScore === null || row.secondTerm?.totalScore === null
  );
  const filteredBroadsheetGroups = broadsheetGroups
    .map((group) => ({
      ...group,
      pupils: group.pupils.filter((row) => {
        if (resultAccessFilter === "ALL") return true;
        if (assessment.status !== "PUBLISHED") return resultAccessFilter === "NOT_PUBLISHED";
        return row.resultAccess?.status === resultAccessFilter;
      }),
    }))
    .filter((group) => group.pupils.length > 0);

  const saveResultAccessOverride = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!overrideTarget || !assessment) return;
    setOverrideSaving(true);
    setOverrideError(null);
    try {
      const isGrant = overrideTarget.action === "GRANT";
      const response = await fetch(isGrant
        ? `/api/admin/results/${id}/access-overrides`
        : `/api/admin/results/access-overrides/${overrideTarget.overrideId}`, {
        method: isGrant ? "POST" : "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: overrideTarget.studentId, reason: overrideReason.trim() }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error || "Failed to update result access override.");
      setOverrideTarget(null);
      setOverrideReason("");
      await fetchAssessment();
    } catch (error) {
      setOverrideError(error instanceof Error ? error.message : "Failed to update result access override.");
    } finally {
      setOverrideSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-0 py-4 sm:px-8 sm:py-8 lg:px-12">
      <div className="relative overflow-hidden border border-border bg-surface px-6 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-8 print:hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-brand-light/40 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />
        <Link href="/admin/results" className="relative text-sm font-medium text-brand hover:underline">
          ← Results
        </Link>
      <div className="relative mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[.16em] text-brand">Academic operations</div>
          {isEditingAssessmentName && assessment.status === "DRAFT" ? (
            <form
              className="mt-3 flex max-w-3xl flex-wrap items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void saveAssessmentName();
              }}
            >
              <input
                autoFocus
                aria-label="Assessment name"
                maxLength={120}
                value={assessmentNameDraft}
                onChange={(event) => setAssessmentNameDraft(event.target.value)}
                className="min-w-[16rem] flex-1 rounded-md border border-border bg-background px-3 py-2 text-2xl font-semibold text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-3xl"
              />
              <Button type="submit" disabled={isSavingAssessmentName} className="gap-2">
                <Save className="h-4 w-4" />
                {isSavingAssessmentName ? "Saving..." : "Save"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={isSavingAssessmentName}
                onClick={() => {
                  setIsEditingAssessmentName(false);
                  setAssessmentNameError(null);
                }}
              >
                <X className="h-4 w-4" />
                Cancel
              </Button>
              {assessmentNameError ? (
                <p role="alert" className="basis-full text-sm text-red-700">{assessmentNameError}</p>
              ) : null}
            </form>
          ) : (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{assessment.name}</h1>
              {assessment.status === "DRAFT" ? (
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2"
                  aria-label="Edit assessment name"
                  onClick={() => {
                    setAssessmentNameDraft(assessment.name);
                    setAssessmentNameError(null);
                    setIsEditingAssessmentName(true);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                  Edit name
                </Button>
              ) : null}
            </div>
          )}
          <p className="mt-2 text-sm text-muted">{assessment.term.name}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {workflowState === 'LOCKED' && (
            <Badge variant="warning" className="flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              Locked
            </Badge>
          )}
          <Badge
            variant={
              assessment.status === "PUBLISHED" ? "success" : assessment.status === "APPROVED" ? "brand" : "default"
            }
          >
            {assessment.status}
          </Badge>
        </div>
      </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Setup Wizard Modal */}
      {showSetupWizard && (
        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 print:hidden">
          <AssessmentSetupWizard
            assessmentId={id}
            onSetupComplete={() => {
              setShowSetupWizard(false);
              fetchAssessment();
            }}
            onCancel={() => setShowSetupWizard(false)}
          />
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-border bg-surface print:hidden">
        <div className="flex gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
              activeTab === "overview"
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("scores")}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
              activeTab === "scores"
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Scores
          </button>
          <button
            onClick={() => setActiveTab("statistics")}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
              activeTab === "statistics"
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Statistics
          </button>
          <button
            onClick={() => setActiveTab("audit")}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
              activeTab === "audit"
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Audit Trail
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
              activeTab === "reports"
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            Reports
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="mt-6 space-y-6">
          {/* Setup Wizard Prompt */}
          {assessment.status === "DRAFT" && !isConfigured && !showSetupWizard && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-amber-900">Assessment Not Configured</h3>
                  <p className="text-sm text-amber-800 mt-1">
                    Define the grading structure (CA/Test/Exam weights) before proceeding.
                  </p>
                  <Button
                    onClick={() => setShowSetupWizard(true)}
                    className="mt-3"
                  >
                    Configure Assessment
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Assessment Actions Panel */}
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Assessment Management</h2>
              {reportSectionsTermId ? reportSectionsClasses.map(({ classId, name }) => (
                <Link
                  key={classId}
                  href={`/admin/report-card-sections/${encodeURIComponent(reportSectionsTermId)}/${encodeURIComponent(classId)}`}
                  className="inline-flex items-center gap-2 rounded-md border border-brand/30 bg-brand-light px-4 py-2 text-sm font-semibold text-brand hover:border-brand/50"
                >
                  Report-card sections · {name}
                </Link>
              )) : null}
            </div>
            <AssessmentActionsPanel
              key={`${assessment.id}:${workflowRevision}`}
              assessmentId={id}
              status={assessment.status}
              schoolId={assessment.schoolId}
              isConfigured={isConfigured}
              workflowState={workflowState}
              onStatusChange={(newStatus) => {
                setAssessment({ ...assessment, status: newStatus });
              }}
            />

            {canShowThirdTermHistory && (
              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-blue-900">Third Term historical totals</h3>
                    <p className="text-sm text-blue-800 mt-1">
                      Enter missing Term 1 / Term 2 totals for this Third Term assessment from the Scores tab.
                    </p>
                  </div>
                  <Button onClick={() => setActiveTab('scores')} variant="outline" className="h-10">
                    Open Scores
                  </Button>
                </div>
              </div>
            )}
          </div>

          {!isConfigured && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-900">Assessment not configured yet.</p>
              <p className="mt-1 text-sm text-amber-800">
                Configure CA, Test, and Exam weights first. Result calculation, locking, unlocking, and publishing are disabled for now.
              </p>
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            <Button href={`/admin/results/${id}/broadsheet`} variant="outline" className="h-10 whitespace-nowrap px-4">
              <Table2 className="h-4 w-4" />
              View Broadsheet
            </Button>
            <Button
              onClick={() => setActiveTab("reports")}
              variant="outline"
              className="h-10 whitespace-nowrap px-4"
            >
              View Report Cards
            </Button>
            <Button className="h-10 whitespace-nowrap px-4 opacity-60 cursor-not-allowed" variant="outline" disabled title="Locked for now">
              Download Results (Locked)
            </Button>
          </div>

          {assessment.status === "PUBLISHED" && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm text-green-700 font-medium">✓ Published to Parents</p>
            </div>
          )}
        </div>
      )}

      {/* Scores Tab */}
      {activeTab === "scores" && (
        <>
          <div className="mt-6 space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Assessment Scores</h2>
              <p className="text-sm text-muted">
                Saved pupil results are displayed grouped by class. Partial component marks are shown even when a final total is not yet available.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-4 text-sm">
            <p className="font-medium text-foreground">
              {rowsWithScores} of {assessment.results.length} result rows contain marks; {rowsWithCompleteScores} have a complete total.
            </p>
            {rowsWithScores > rowsWithCompleteScores && (
              <p className="mt-1 text-muted">
                Incomplete component marks are shown in the subject columns. A total and statistics are calculated only after all required components are entered.
              </p>
            )}
          </div>

          {assessment.term?.sortOrder === 3 && (
            <div className="mt-6 rounded-lg border border-border bg-surface p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold">Third Term Historical Totals</h3>
                  <p className="text-sm text-muted">
                    These totals are aggregated from published results in previous terms for the same academic year.
                  </p>
                </div>
                {assessment.thirdTermHistory?.terms?.length ? (
                  <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {assessment.thirdTermHistory.terms.length} previous term{assessment.thirdTermHistory.terms.length === 1 ? '' : 's'} included
                  </div>
                ) : null}
              </div>

              {thirdTermResultRows.length ? (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[860px] text-left text-sm">
                    <thead className="border-b border-border bg-background text-muted">
                      <tr>
                        <th className="px-3 py-3 font-medium">Student</th>
                        <th className="px-3 py-3 font-medium">Subject</th>
                        <th className="px-3 py-3 font-medium text-center">First Term</th>
                        <th className="px-3 py-3 font-medium text-center">Second Term</th>
                        <th className="px-3 py-3 font-medium text-center">Third Term CA</th>
                        <th className="px-3 py-3 font-medium text-center">Third Term Exam</th>
                        <th className="px-3 py-3 font-medium text-center">Third Term Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {thirdTermResultRows.map((row) => {
                        const firstTermInputKey = `${row.pupilId}|||${row.subjectId ? `id:${row.subjectId}` : `name:${row.subjectName}`}|||${row.firstTerm?.termId ?? ''}`;
                        const secondTermInputKey = `${row.pupilId}|||${row.subjectId ? `id:${row.subjectId}` : `name:${row.subjectName}`}|||${row.secondTerm?.termId ?? ''}`;
                        const firstTermValue = row.firstTerm?.totalScore ?? null;
                        const secondTermValue = row.secondTerm?.totalScore ?? null;
                        const firstTermEditedValue = historicalTotalsInput[firstTermInputKey] ?? '';
                        const secondTermEditedValue = historicalTotalsInput[secondTermInputKey] ?? '';

                        return (
                          <tr key={`${row.pupilId}:${row.subjectId ?? row.subjectName}`} className="border-t border-border hover:bg-background/50">
                            <td className="px-3 py-3 font-medium">
                              <span>{row.pupilName}</span>
                              {row.isInactive && <Badge variant="warning" className="ml-2">Inactive</Badge>}
                            </td>
                            <td className="px-3 py-3 text-sm text-muted">{row.subjectName}</td>
                            <td className="px-3 py-3 text-center">
                              {firstTermValue !== null ? (
                                <span className="inline-flex items-center gap-1 font-medium text-gray-900">
                                  {firstTermValue}
                                  <span className="text-[10px] text-gray-500">🔒</span>
                                </span>
                              ) : canEditHistorical ? (
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  step="0.1"
                                  min="0"
                                  value={firstTermEditedValue}
                                  onChange={(event) => handleHistoricalTotalChange(firstTermInputKey, event.target.value)}
                                  className="mx-auto w-24 rounded border border-border bg-white px-2 py-1 text-sm text-center focus:border-brand focus:outline-none"
                                  placeholder="—"
                                />
                              ) : (
                                <span className="text-muted">—</span>
                              )}
                            </td>
                            <td className="px-3 py-3 text-center">
                              {secondTermValue !== null ? (
                                <span className="inline-flex items-center gap-1 font-medium text-gray-900">
                                  {secondTermValue}
                                  <span className="text-[10px] text-gray-500">🔒</span>
                                </span>
                              ) : canEditHistorical ? (
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  step="0.1"
                                  min="0"
                                  value={secondTermEditedValue}
                                  onChange={(event) => handleHistoricalTotalChange(secondTermInputKey, event.target.value)}
                                  className="mx-auto w-24 rounded border border-border bg-white px-2 py-1 text-sm text-center focus:border-brand focus:outline-none"
                                  placeholder="—"
                                />
                              ) : (
                                <span className="text-muted">—</span>
                              )}
                            </td>
                            <td className="px-3 py-3 text-center text-gray-900">{row.thirdTermCa !== null ? row.thirdTermCa : '—'}</td>
                            <td className="px-3 py-3 text-center text-gray-900">{row.thirdTermExam !== null ? row.thirdTermExam : '—'}</td>
                            <td className="px-3 py-3 text-center font-semibold text-gray-900">{row.thirdTermTotal !== null ? row.thirdTermTotal : '—'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-600">
                  No published results were found for Term 1 or Term 2 in the current academic year.
                </div>
              )}

              {canEditHistorical && hasMissingHistoricalTotals ? (
                <div className="mt-6 rounded-lg border border-border bg-surface p-4">
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-sm font-semibold">Save missing historical totals</h4>
                      <p className="text-sm text-muted">
                        Enter missing Term 1 / Term 2 totals for students that do not have published results.
                      </p>
                    </div>
                    <Button
                      onClick={saveHistoricalTotals}
                      disabled={isSavingHistoricalTotals}
                    >
                      {isSavingHistoricalTotals ? 'Saving...' : 'Save missing totals'}
                    </Button>
                  </div>

                  {historicalTotalsError ? (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      {historicalTotalsError}
                    </div>
                  ) : null}

                  {historicalTotalsSuccess ? (
                    <div className="mt-3 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                      {historicalTotalsSuccess}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}
        </>
      )}

      {/* Results Summary Table */}
      {activeTab === "scores" && assessment.status === "DRAFT" && (assessment.participationClasses?.length ?? 0) > 0 && (
        <section className="mt-6 space-y-4 rounded-lg border border-border bg-surface p-4 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold">Subject participation</h2>
            <p className="mt-1 max-w-4xl text-sm leading-6 text-muted">
              Class positions use core subjects only. Mark optional subjects as electives, then explicitly confirm which pupils take each elective. A pupil marked “Not taking” is excluded from that subject and is not given a zero.
            </p>
          </div>
          <div className="space-y-4">
            {assessment.participationClasses?.map((classRecord) => (
              <details key={classRecord.id} className="border border-border bg-background">
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-foreground">
                  {classRecord.name}{classRecord.arm ? ` ${classRecord.arm}` : ""} · {classRecord.subjectClasses.length} subject{classRecord.subjectClasses.length === 1 ? "" : "s"}
                </summary>
                <div className="divide-y divide-border border-t border-border">
                  {classRecord.subjectClasses.map((assignment) => {
                    const policyKey = `${classRecord.id}:${assignment.subjectId}:policy`;
                    return (
                      <div key={assignment.subjectId} className="space-y-3 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="font-medium text-foreground">{assignment.subject.name}</h3>
                            <p className="text-xs text-muted">
                              {assignment.isElective ? "Elective · excluded from overall class position" : "Core · included in overall class position"}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            disabled={Boolean(participationSavingKey)}
                            onClick={() => updateElectivePolicy(classRecord.id, assignment.subjectId, !assignment.isElective)}
                            className="h-9"
                          >
                            {participationSavingKey === policyKey
                              ? "Saving…"
                              : assignment.isElective ? "Mark as core" : "Mark as elective"}
                          </Button>
                        </div>
                        {assignment.isElective ? (
                          <details className="rounded border border-border bg-surface">
                            <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-foreground">
                              Review pupil participation ({classRecord.pupils.length})
                            </summary>
                            <div className="divide-y divide-border border-t border-border">
                              {classRecord.pupils.map((pupil) => {
                                const result = assessment.results.find((item) =>
                                  item.pupilId === pupil.id &&
                                  (item.subjectId === assignment.subjectId ||
                                    (!item.subjectId && item.subject?.trim().toLowerCase() === assignment.subject.name.trim().toLowerCase()))
                                );
                                const participationStatus = result?.participationStatus ?? "UNCONFIRMED";
                                const participationKey = `${classRecord.id}:${assignment.subjectId}:${pupil.id}`;
                                const hasMarks = Boolean(result && (
                                  [result.caScore, result.testScore, result.examScore, result.totalScore]
                                    .some((score) => score !== null && score !== undefined) ||
                                  result.scores
                                ));
                                return (
                                  <div key={pupil.id} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5">
                                    <div className="min-w-48">
                                      <p className="text-sm font-medium text-foreground">{pupil.lastName} {pupil.firstName}</p>
                                      <p className="text-xs text-muted">
                                        {pupil.admissionNo ? `${pupil.admissionNo} · ` : ""}
                                        {participationStatus === "NOT_TAKING"
                                          ? "Not taking"
                                          : participationStatus === "ENROLLED"
                                            ? hasMarks ? "Taking · marks recorded" : "Taking · marks pending"
                                            : "Participation not confirmed"}
                                      </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      {participationStatus !== "ENROLLED" ? (
                                        <Button
                                          type="button"
                                          variant="outline"
                                          disabled={Boolean(participationSavingKey)}
                                          onClick={() => updateSubjectParticipation(classRecord.id, pupil.id, assignment.subjectId, "ENROLLED")}
                                          className="h-8 text-xs"
                                        >
                                          {participationSavingKey === participationKey ? "Saving…" : "Confirm taking"}
                                        </Button>
                                      ) : null}
                                      {participationStatus !== "NOT_TAKING" ? (
                                        <Button
                                          type="button"
                                          variant="outline"
                                          disabled={Boolean(participationSavingKey) || hasMarks}
                                          title={hasMarks ? "This pupil already has marks. Review or clear them before changing participation." : undefined}
                                          onClick={() => updateSubjectParticipation(classRecord.id, pupil.id, assignment.subjectId, "NOT_TAKING")}
                                          className="h-8 text-xs"
                                        >
                                          {participationSavingKey === participationKey ? "Saving…" : "Mark not taking"}
                                        </Button>
                                      ) : null}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </details>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
          <p className="text-xs leading-5 text-muted">
            Elective classification is a class curriculum setting and carries forward to future assessments. Confirm every elective pupil before validation; enrolled pupils still need complete marks.
          </p>
        </section>
      )}

      {activeTab === "scores" && broadsheetGroups.length > 0 && (
        <div className="mt-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Scores Entered</h2>
              <p className="mt-1 text-sm text-muted">Publication and family access are tracked separately.</p>
            </div>
            <label className="w-full max-w-sm text-sm font-medium text-foreground">
              Filter by result access status
              <select value={resultAccessFilter} onChange={(event) => setResultAccessFilter(event.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                <option value="ALL">All students</option>
                <option value="NOT_PUBLISHED">Not published</option>
                <option value="ACCESSIBLE">Accessible</option>
                <option value="RESTRICTED_OUTSTANDING_FEES">Restricted – Outstanding Fees</option>
                <option value="ACCESSIBLE_ADMIN_OVERRIDE">Accessible – Administrative Override</option>
              </select>
            </label>
          </div>
          {filteredBroadsheetGroups.map((group) => (
            <div key={group.className} className="space-y-4">
              <div className="rounded-lg border border-border bg-surface p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-brand">Class: {group.className}</p>
                    <p className="text-sm text-muted">{group.pupils.length} student{group.pupils.length === 1 ? "" : "s"}</p>
                  </div>
                  <p className="text-sm text-muted">Overall totals, averages and class positions use core subjects. Electives are ranked within their own subject.</p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full min-w-[1100px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-border bg-background text-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium sm:px-4">#</th>
                      <th className="px-3 py-2 font-medium sm:px-4">Name</th>
                      <th className="px-3 py-2 font-medium sm:px-4">Adm. No</th>
                      {group.subjects.map((subject) => (
                        <th key={subject.subjectId} className="px-3 py-2 font-medium text-center sm:px-4">
                          {subject.subjectName}
                        </th>
                      ))}
                      <th className="px-3 py-2 font-medium text-center sm:px-4">Core total</th>
                      <th className="px-3 py-2 font-medium text-center sm:px-4">Core avg</th>
                      <th className="px-3 py-2 font-medium text-center sm:px-4">Core pos</th>
                      <th className="px-3 py-2 font-medium text-center sm:px-4">Grade</th>
                      <th className="px-3 py-2 font-medium sm:px-4">Result access</th>
                      <th className="px-3 py-2 font-medium text-right sm:px-4">Outstanding</th>
                      <th className="px-3 py-2 font-medium sm:px-4">Override</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.pupils.map((row, index) => (
                      <tr key={row.pupilId} className="border-t border-border hover:bg-background/50">
                        <td className="px-3 py-2 font-medium sm:px-4">{index + 1}</td>
                        <td className="px-3 py-2 font-medium sm:px-4">
                          <span>{row.name}</span>
                          {row.isInactive && <Badge variant="warning" className="ml-2">Inactive</Badge>}
                        </td>
                        <td className="px-3 py-2 text-muted sm:px-4">{row.admissionNo ?? '—'}</td>
                        {row.subjectScores.map((score) => (
                          <td key={score.subjectId} className="px-3 py-2 text-center sm:px-4">
                            {score.participationStatus === "NOT_TAKING" ? (
                              <span className="text-xs text-muted">Not taking</span>
                            ) : score.totalScore !== null ? (
                              Math.round(score.totalScore)
                            ) : score.partialScores.length > 0 ? (
                              <span
                                className="inline-block max-w-48 text-left text-xs text-amber-800"
                                title={score.partialScores.map((part) => `${part.name}: ${part.score}/${part.maxScore}`).join(", ")}
                              >
                                Partial: {score.partialScores
                                  .map((part) => `${part.name} ${part.score}/${part.maxScore}`)
                                  .join(" · ")}
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>
                        ))}
                        <td className="px-3 py-2 text-center font-semibold sm:px-4">
                          {row.total !== null ? Math.round(row.total) : '—'}
                        </td>
                        <td className="px-3 py-2 text-center sm:px-4">
                          {row.average !== null ? row.average.toFixed(1) : '—'}
                        </td>
                        <td className="px-3 py-2 text-center font-semibold text-brand sm:px-4">
                          {group.positionMap[row.pupilId] ?? '—'}
                        </td>
                        <td className="px-3 py-2 text-center sm:px-4">
                          {row.grade ?? '—'}
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          {assessment.status !== "PUBLISHED" ? (
                            <Badge variant="outline">Not published</Badge>
                          ) : row.resultAccess?.status === "RESTRICTED_OUTSTANDING_FEES" ? (
                            <Badge variant="warning">Restricted – Outstanding Fees</Badge>
                          ) : row.resultAccess?.status === "ACCESSIBLE_ADMIN_OVERRIDE" ? (
                            <Badge variant="success">Accessible – Administrative Override</Badge>
                          ) : (
                            <Badge variant="success">Accessible</Badge>
                          )}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums sm:px-4">
                          {typeof row.resultAccess?.outstandingBalance === "number"
                            ? new Intl.NumberFormat(undefined, { style: "currency", currency: assessment.resultAccessSettings?.currency || "NGN" }).format(row.resultAccess.outstandingBalance / 100)
                            : "—"}
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          {assessment.status === "PUBLISHED" && assessment.resultAccessSettings?.allowAdministrativeOverride && assessment.resultAccessSettings.canManageOverrides && row.resultAccess?.activeOverride ? (
                            <Button type="button" variant="outline" className="h-8 whitespace-nowrap text-xs" onClick={() => {
                              setOverrideTarget({ studentId: row.pupilId, studentName: row.name, action: "REVOKE", overrideId: row.resultAccess?.activeOverride?.id });
                              setOverrideReason("");
                              setOverrideError(null);
                            }}>
                              <ArrowRightLeft className="h-3.5 w-3.5" /> Revoke
                            </Button>
                          ) : assessment.status === "PUBLISHED" && assessment.resultAccessSettings?.allowAdministrativeOverride && assessment.resultAccessSettings.canManageOverrides && row.resultAccess?.status === "RESTRICTED_OUTSTANDING_FEES" ? (
                            <Button type="button" variant="outline" className="h-8 whitespace-nowrap text-xs" onClick={() => {
                              setOverrideTarget({ studentId: row.pupilId, studentName: row.name, action: "GRANT" });
                              setOverrideReason("");
                              setOverrideError(null);
                            }}>
                              Grant override
                            </Button>
                          ) : <span className="text-muted">—</span>}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-background font-semibold">
                      <td colSpan={3} className="px-3 py-2 sm:px-4">Class Stats</td>
                      {group.subjectStats.map((subjectStat) => (
                        <td key={subjectStat.subjectId} className="px-3 py-2 text-center text-sm text-muted sm:px-4">
                          Avg: {subjectStat.avg !== null ? subjectStat.avg.toFixed(1) : '—'}
                        </td>
                      ))}
                      <td className="px-3 py-2 text-center text-muted sm:px-4">
                        Overall: {group.classAverage !== null ? group.classAverage.toFixed(1) : '—'}
                      </td>
                      <td colSpan={6} />
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "scores" && broadsheetGroups.length === 0 && (
        <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
          <p className="text-gray-600">No saved assessment results are available for this assessment yet.</p>
        </div>
      )}

      {overrideTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="presentation">
          <form onSubmit={saveResultAccessOverride} role="dialog" aria-modal="true" aria-labelledby="result-access-override-title" className="w-full max-w-lg space-y-5 border border-border bg-surface p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="result-access-override-title" className="text-lg font-semibold text-foreground">
                  {overrideTarget.action === "GRANT" ? "Grant result access override" : "Revoke result access override"}
                </h2>
                <p className="mt-1 text-sm text-muted">{overrideTarget.studentName} · {assessment.term.name} · {assessment.term.academicYear?.name}</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setOverrideTarget(null)} className="inline-flex h-8 w-8 items-center justify-center border border-border text-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="block text-sm font-medium text-foreground">
              {overrideTarget.action === "GRANT" ? "Reason for exceptional access" : "Revocation reason (optional)"}
              <textarea value={overrideReason} onChange={(event) => setOverrideReason(event.target.value)} required={overrideTarget.action === "GRANT"} minLength={overrideTarget.action === "GRANT" ? 5 : undefined} maxLength={1000} rows={4} className="mt-2 w-full rounded-md border border-border bg-background p-3 text-sm" />
            </label>
            {overrideError ? <p role="alert" className="text-sm text-error">{overrideError}</p> : null}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOverrideTarget(null)}>Cancel</Button>
              <Button type="submit" disabled={overrideSaving || (overrideTarget.action === "GRANT" && overrideReason.trim().length < 5)}>
                {overrideSaving ? "Saving…" : overrideTarget.action === "GRANT" ? "Grant access" : "Revoke access"}
              </Button>
            </div>
          </form>
        </div>
      ) : null}

      <ErrorModal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title={saveModalTitle}
        message={saveModalMessage}
        type={saveModalType}
        confirmLabel={saveModalType === "success" ? "Done" : "Review"}
      />
      <ErrorModal
        isOpen={Boolean(participationFeedback)}
        onClose={() => setParticipationFeedback(null)}
        title={participationFeedback?.type === "success" ? "Participation updated" : "Unable to update participation"}
        message={participationFeedback?.message ?? ""}
        type={participationFeedback?.type ?? "error"}
        confirmLabel="Okay"
      />

      {/* Statistics Tab */}
      {activeTab === "statistics" && (
        <div className="mt-6">
          <ClassStatistics assessmentId={id} schoolId={assessment.schoolId} />
        </div>
      )}

      {/* Audit Trail Tab */}
      {activeTab === "audit" && (
        <div className="mt-6">
          <AuditTrail assessmentId={id} schoolId={assessment.schoolId} />
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <div className="mt-6">
          <AdminReportsTab 
            assessmentId={id} 
            pupils={reportPupils} 
            status={assessment.status}
          />
        </div>
      )}
    </div>
  );
}

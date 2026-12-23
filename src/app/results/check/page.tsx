"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronRight, Filter, GraduationCap, Lock, RefreshCw } from "lucide-react";
import { Building2, ShieldCheck } from "lucide-react";
import { AppLogo } from "@/components/app-logo";
import { ErrorModal } from "@/components/ui/error-modal";
import { getBackendUrl } from "@/lib/backend-url";
import ParentPageShell from "@/components/parent-page-shell";
import { WaecReportCard } from "@/components/teacher/waec-report-card";
import { ContextualAdSlot } from "@/components/login-page-ad-slot";
import SubscriptionSuspended from "@/components/subscription-suspended";

interface Result {
  id: string;
  subject: string;
  assessmentId: string;
  caScore?: number;
  testScore?: number;
  examScore?: number;
  totalScore?: number;
  grade?: string;
  termId?: string | null;
  term?: string | null;
}

interface Term {
  id: string;
  name: string;
  sortOrder?: number;
}

function mapPublicResultError(payload: any): string | null {
  const code = String(payload?.code || '').trim();
  const message = String(payload?.error || payload?.message || '').trim();

  if (code === 'SCHOOL_SCOPE_REQUIRED' || message === 'SCHOOL_SCOPE_REQUIRED') {
    return 'We could not verify this school. Please check the school code and try again.';
  }

  if (code === 'SCHOOL_SUBSCRIPTION_SUSPENDED' || code === 'SUBSCRIPTION_INACTIVE') {
    return null;
  }

  return message || null;
}

function ResultWorkspace({ children, hasResults = false }: { children: React.ReactNode; hasResults?: boolean }) {
  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-8 sm:py-10">
      <div className={`mx-auto grid overflow-hidden border border-border bg-surface ${hasResults ? 'max-w-[1440px] grid-cols-1' : 'max-w-6xl lg:grid-cols-[.8fr_1.2fr]'}`}>
        {!hasResults ? (
          <section className="relative hidden overflow-hidden border-r border-border bg-brand/5 p-10 lg:flex lg:flex-col lg:justify-between">
            <div className="absolute right-0 top-0 h-2/3 w-2/3 bg-brand-light/50 [clip-path:polygon(35%_0,100%_0,100%_100%,0_60%)]" />
            <div className="relative">
              <AppLogo href="/" size="lg" />
              <p className="mt-16 text-xs font-bold uppercase tracking-[.18em] text-brand">SchoolBase results</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">Access your school results.</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-muted">Use the school code, admission number, and result PIN provided by your school to view published academic results.</p>
            </div>
            <div className="relative grid gap-3 text-sm text-muted">
              <div className="flex items-center gap-3 border border-border bg-surface px-4 py-3"><Building2 className="h-4 w-4 text-brand" /> Built for school communities</div>
              <div className="flex items-center gap-3 border border-border bg-surface px-4 py-3"><ShieldCheck className="h-4 w-4 text-brand" /> PIN-protected access</div>
              <ContextualAdSlot path="/results/check" compact />
            </div>
          </section>
        ) : null}
        <section className={`min-w-0 p-6 sm:p-10 ${hasResults ? 'lg:p-8' : ''}`}>
          {!hasResults ? <div className="mb-8 flex justify-center lg:hidden"><AppLogo href="/" size="lg" /></div> : null}
          {children}
        </section>
      </div>
    </div>
  );
}

export default function PublicResultCheckPage() {
  const [terms, setTerms] = useState<Term[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<Term | null>(null);
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string | null>(null);
  const [reportCardData, setReportCardData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinChecking, setPinChecking] = useState(false);
  const [pinRequired, setPinRequired] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [schoolCode, setSchoolCode] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");
  const [pin, setPin] = useState("");
  const [termId, setTermId] = useState("");
  const [student, setStudent] = useState<any>(null);
  const [school, setSchool] = useState<any>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [subscriptionSuspended, setSubscriptionSuspended] = useState<{ reason?: string; schoolName?: string } | null>(null);
  const [restricted, setRestricted] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  const backendUrl = getBackendUrl();
  const selectedResult = results.find((result) => result.assessmentId === selectedAssessmentId) ?? null;
  const activeResultsLabel = selectedTerm
    ? `${selectedTerm.name}${selectedResult?.subject ? ` • ${selectedResult.subject}` : ""}`
    : selectedResult?.subject || "Results";

  const loadData = async () => {
    setError(null);
    setLoading(false);
    setResults([]);
    setReportCardData(null);
    setSelectedAssessmentId(null);
    setSelectedTerm(null);
    setTerms([]);
    setStudent(null);
    setSchool(null);
    setStatusMessage(null);
    setSubscriptionSuspended(null);
    setRestricted(false);
    setPinRequired(false);
    setHasResults(false);
    setPinError(null);
    setPinInput("");
    setPinChecking(false);
    setSchoolCode("");
    setAdmissionNo("");
    setPin("");
    setTermId("");
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setDownloadError(null);
    setStatusMessage(null);
    setSubscriptionSuspended(null);
    setRestricted(false);
    setPinRequired(false);
    setHasResults(false);
    setPinError(null);
    setResults([]);
    setReportCardData(null);
    setSelectedAssessmentId(null);

    try {
      const response = await fetch(`${backendUrl}/api/results/check`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schoolCode, admissionNo, pin, termId }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.code === 'SCHOOL_SUBSCRIPTION_SUSPENDED' || data?.code === 'SUBSCRIPTION_INACTIVE') {
          setSubscriptionSuspended({ reason: data.reason || data.message, schoolName: data.school?.name });
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          return;
        }
        if (data?.restricted || data?.code === "RESULT_ACCESS_RESTRICTED") {
          setRestricted(true);
          setHasResults(false);
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          return;
        }
        if (data?.code === 'SCHOOL_SCOPE_REQUIRED' || data?.error === 'SCHOOL_SCOPE_REQUIRED') {
          setSubscriptionSuspended({
            reason: 'We could not verify this school’s access. Please check the school code or contact the school for assistance.',
            schoolName: undefined,
          });
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          return;
        }

        if (data?.requiresPin) {
          const nextStudent = data.student || null;
          const nextSchool = data.school || null;

          if (nextStudent && nextSchool) {
            setStudent(nextStudent);
            setSchool(nextSchool);
            setPinRequired(true);
            setPinInput("");
            setLoading(false);
            return;
          }
        }

        if (typeof data?.error === "string" && /pin|expired/i.test(data.error)) {
          setPinError(data.error);
          setPinRequired(true);
          setStudent(data.student || student);
          setSchool(data.school || school);
          setLoading(false);
          return;
        }

        const mappedError = mapPublicResultError(data);
        throw new Error(mappedError || "Unable to check results");
      }

      const nextResults: Result[] = data.results || [];
      const nextReportCards = data.reportCards || [];
      const nextTerms = nextResults.reduce<Term[]>((acc, item) => {
        const termIdValue = item.termId ?? item.id ?? null;
        const termName = item.term ?? "Latest Term";
        if (!termIdValue) return acc;
        const exists = acc.some((existing) => existing.id === termIdValue || existing.name === termName);
        if (!exists) {
          acc.push({ id: termIdValue, name: termName });
        }
        return acc;
      }, []);

      const nextStudent = data.student || null;
      const nextSchool = data.school || null;
      setStatusMessage(typeof data?.message === "string" ? data.message : null);
      setResults(nextResults);
      setTerms(nextTerms);
      setStudent(nextStudent);
      setSchool(nextSchool);

      const nextSelectedTerm = data.term
        ? { id: data.term.id, name: data.term.name, sortOrder: data.term.sortOrder }
        : nextTerms[0] ?? null;
      setSelectedTerm(nextSelectedTerm);
      setTermId(data.term?.id || "");

      const firstAssessmentId = nextResults[0]?.assessmentId ?? null;
      const matchedReportCard = nextReportCards.find((card: any) => card.assessmentId === firstAssessmentId) || nextReportCards[0] || null;
      setSelectedAssessmentId(firstAssessmentId);
      setReportCardData(matchedReportCard);
      setHasResults(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to check results");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async (pupilId: string) => {
    if (!selectedAssessmentId || !pupilId || !school?.id) {
      setDownloadError("Report card details are not available yet.");
      return;
    }

    try {
      setDownloadError(null);
      const response = await fetch(`/api/pdf-reports/${selectedAssessmentId}/${pupilId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          schoolCode,
          admissionNo,
          pin,
          assessmentId: selectedAssessmentId,
        }),
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        if (errorPayload?.code === 'SCHOOL_SUBSCRIPTION_SUSPENDED' || errorPayload?.code === 'SUBSCRIPTION_INACTIVE') {
          setSubscriptionSuspended({ reason: errorPayload.reason || errorPayload.message, schoolName: errorPayload.school?.name });
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          return;
        }
        if (errorPayload?.code === 'SCHOOL_SCOPE_REQUIRED' || errorPayload?.error === 'SCHOOL_SCOPE_REQUIRED') {
          setSubscriptionSuspended({
            reason: 'We could not verify this school’s access. Please check the school code or contact the school for assistance.',
            schoolName: undefined,
          });
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          return;
        }
        if (errorPayload?.restricted || errorPayload?.code === "RESULT_ACCESS_RESTRICTED") {
          setRestricted(true);
          setHasResults(false);
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          setStatusMessage(errorPayload?.message || null);
          return;
        }
        const mappedError = mapPublicResultError(errorPayload);
        throw new Error(mappedError || "Failed to download PDF");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      const studentName = [student?.lastName, student?.firstName].filter(Boolean).join(" ").trim() || student?.admissionNo || "student";
      const termName = selectedTerm?.name || "results";
      const safeStudentName = studentName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const safeTermName = termName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const fileName = `${safeStudentName || "student"}-${safeTermName || "results"}.pdf`;
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to download PDF";
      setDownloadError(message);
      console.error("PDF download failed:", err);
    }
  };

  const handleUnlockResults = async () => {
    if (!pinInput.trim() || !student) {
      setPinError("Please enter a valid PIN");
      return;
    }

    setPinChecking(true);
    setPinError(null);

    try {
      // For the public page, we verify PIN by re-sending the original check request
      // with the updated PIN from the modal
      const response = await fetch(`${backendUrl}/api/results/check`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          schoolCode, 
          admissionNo, 
          pin: pinInput, 
          termId 
        }),
      });

      const data = await response.json().catch(() => ({}));
      
      if (!response.ok) {
        if (data?.restricted || data?.code === "RESULT_ACCESS_RESTRICTED") {
          setPin(pinInput.trim());
          setRestricted(true);
          setHasResults(false);
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          setPinRequired(false);
          return;
        }
        if (data?.code === 'SCHOOL_SCOPE_REQUIRED' || data?.error === 'SCHOOL_SCOPE_REQUIRED') {
          setSubscriptionSuspended({
            reason: 'We could not verify this school’s access. Please check the school code or contact the school for assistance.',
            schoolName: undefined,
          });
          setResults([]);
          setReportCardData(null);
          setSelectedAssessmentId(null);
          setPinRequired(false);
          return;
        }
        // If still getting PIN error, show it
        if (data?.error?.includes("PIN")) {
          setPinError(data.error);
        } else {
          setPinError("Unable to verify PIN. Please try again.");
        }
        return;
      }

      // PIN verified successfully - update the pin state and clear the modal
      setPin(pinInput);
      setPinRequired(false);
      setPinInput("");
      
      // Update results with the newly fetched data
      const nextResults: Result[] = data.results || [];
      const nextReportCards = data.reportCards || [];
      setStatusMessage(typeof data?.message === 'string' ? data.message : null);
      setResults(nextResults);
      
      const firstAssessmentId = nextResults[0]?.assessmentId ?? null;
      const matchedReportCard = nextReportCards.find((card: any) => card.assessmentId === firstAssessmentId) || nextReportCards[0] || null;
      setSelectedAssessmentId(firstAssessmentId);
      setReportCardData(matchedReportCard);
      setHasResults(true);
    } catch (err) {
      setPinError(err instanceof Error ? err.message : "Unable to verify PIN");
    } finally {
      setPinChecking(false);
    }
  };

  if (subscriptionSuspended) {
    return (
      <SubscriptionSuspended
        reason={subscriptionSuspended.reason}
        schoolName={subscriptionSuspended.schoolName}
        showRenewAction={false}
      />
    );
  }

  if (loading) {
    return (
      <ParentPageShell onRefresh={loadData}>
        <ResultWorkspace><div className="space-y-6">
          <div className="space-y-2">
            <div className="h-10 w-48 bg-slate-200 rounded-lg animate-pulse"></div>
            <div className="h-5 w-64 bg-slate-100 rounded animate-pulse"></div>
          </div>
          <div className="border border-border bg-white p-5 space-y-4 animate-pulse">
            <div className="h-5 w-32 bg-slate-200 rounded"></div>
            {[1, 2].map((i) => (
              <div key={i} className="h-10 w-24 bg-slate-100 rounded inline-block mr-2"></div>
            ))}
          </div>
          {[1, 2].map((i) => (
            <div key={i} className="border border-border bg-white p-5 space-y-3 animate-pulse">
              <div className="h-5 w-40 bg-slate-200 rounded"></div>
              <div className="h-16 w-full bg-slate-100 rounded"></div>
            </div>
          ))}
        </div></ResultWorkspace>
      </ParentPageShell>
    );
  }

  if (error) {
    return (
      <ParentPageShell onRefresh={loadData}>
        <ErrorModal
          isOpen={Boolean(error)}
          onClose={() => setError(null)}
          title="Error"
          message={error}
          type="error"
          confirmLabel="Close"
        />
        <ResultWorkspace><div className="border border-border bg-white p-8 text-center"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">RESULT CHECKER</p><h1 className="mt-3 text-2xl font-semibold text-foreground">We couldn&apos;t load results</h1><p className="mt-2 text-sm text-muted">Close this message and try the check again.</p></div></ResultWorkspace>
      </ParentPageShell>
    );
  }

  if (pinRequired && student && school) {
    return (
      <ParentPageShell onRefresh={loadData}>
        <ErrorModal
          isOpen={Boolean(pinError)}
          onClose={() => setPinError(null)}
          title="Invalid PIN"
          message={pinError || "The supplied PIN is invalid or has expired."}
          type="error"
          confirmLabel="Close"
        />
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-foreground/40 p-4">
          <div className="border border-border bg-white shadow-xl max-w-md w-full p-8 space-y-6">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-brand-light flex items-center justify-center mb-4">
                <Lock className="w-8 h-8 text-brand" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">PIN Required</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Enter the result PIN provided by the school to view the results for {[student.lastName, student.firstName].filter(Boolean).join(" ") || "this student"}.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="results-pin-modal" className="mb-2 block text-sm font-medium text-foreground">PIN</label>
                <input
                  id="results-pin-modal"
                  value={pinInput}
                  onChange={(event) => setPinInput(event.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !pinChecking && handleUnlockResults()}
                  placeholder="Enter PIN"
                  type="password"
                  maxLength={20}
                  autoFocus
                  className="w-full border border-border bg-background px-4 py-3 text-center text-lg font-semibold text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>

              <button
                type="button"
                onClick={handleUnlockResults}
                disabled={pinChecking || !pinInput.trim()}
                className="w-full bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pinChecking ? "Verifying..." : "Unlock Results"}
              </button>
            </div>

            <p className="text-center text-xs text-muted">
              Your PIN is confidential and used only to verify access.
            </p>
          </div>
        </div>
      </ParentPageShell>
    );
  }

  const visibleResults = results.reduce<Result[]>((acc, result) => {
    const exists = acc.some((item) => item.assessmentId === result.assessmentId || item.subject === result.subject);
    if (!exists) {
      acc.push(result);
    }
    return acc;
  }, []);

  return (
    <ParentPageShell onRefresh={loadData}>
      <ErrorModal
        isOpen={Boolean(pinError)}
        onClose={() => setPinError(null)}
        title="Invalid PIN"
        message={pinError || "The supplied PIN is invalid or has expired."}
        type="error"
        confirmLabel="Close"
      />
      <ResultWorkspace hasResults={hasResults}><div className="space-y-4 print:space-y-0">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6 print:hidden">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">RESULT CHECKER</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
              {hasResults ? "Student results" : "Academic results"}
            </h1>
            {!hasResults ? (
              <p className="mt-2 text-sm text-muted">Check a student&apos;s published results with a school code, admission number, and PIN.</p>
            ) : null}
          </div>
          {hasResults ? (
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex h-10 items-center justify-center border border-border bg-white px-4 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Check another result
            </button>
          ) : null}
        </div>

        {restricted && !hasResults && (
          <section role="status" className="w-full border border-amber-300 bg-amber-50 p-6 sm:p-8 print:hidden">
            <div className="mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">SchoolBase</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">Result Access Restricted</h2>
              <p className="mt-3 text-sm leading-6 text-foreground">
                Your child&apos;s result is ready. However, access is currently restricted due to an outstanding school fees balance. Kindly contact the school or clear the outstanding balance to access the result.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => formRef.current?.requestSubmit()} disabled={loading} className="inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                  <RefreshCw className="h-4 w-4" /> Check Again
                </button>
                <button type="button" onClick={() => void loadData()} className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground">
                  <ArrowLeft className="h-4 w-4" /> Go Back
                </button>
              </div>
            </div>
          </section>
        )}

        {!hasResults && (
          <div className="w-full print:hidden">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <Filter className="h-5 w-5 text-brand" />
              <h2 className="font-semibold text-foreground">Check Results</h2>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className={`mt-8 flex flex-col gap-5 ${restricted ? "hidden" : ""}`}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="mt-1">
                  <label htmlFor="results-school-code" className="mb-2 block text-sm font-medium text-foreground">School Code</label>
                  <input
                    id="results-school-code"
                    name="results-school-code"
                    value={schoolCode}
                    onChange={(event) => setSchoolCode(event.target.value)}
                    placeholder="Enter school slug or initials"
                    autoComplete="off"
                    data-lpignore="true"
                    className="w-full border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    required
                  />
                </div>
                <div className="mt-1">
                  <label htmlFor="results-admission-number" className="mb-2 block text-sm font-medium text-foreground">Admission Number</label>
                  <input
                    id="results-admission-number"
                    name="results-admission-number"
                    value={admissionNo}
                    onChange={(event) => setAdmissionNo(event.target.value)}
                    placeholder="Enter admission number"
                    autoComplete="off"
                    data-lpignore="true"
                    className="w-full border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="mt-1">
                  <label htmlFor="results-term" className="mb-2 block text-sm font-medium text-foreground">Term</label>
                  <select
                    id="results-term"
                    name="results-term"
                    value={termId}
                    onChange={(event) => setTermId(event.target.value)}
                    autoComplete="off"
                    className="w-full border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  >
                    <option value="">Latest Term</option>
                    {terms.map((term) => (
                      <option key={term.id} value={term.id}>
                        {term.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-1">
                  <label htmlFor="results-pin" className="mb-2 block text-sm font-medium text-foreground">PIN</label>
                  <input
                    id="results-pin"
                    name="results-pin"
                    value={pin}
                    onChange={(event) => setPin(event.target.value)}
                    placeholder="Enter result PIN"
                    type="password"
                    maxLength={20}
                    autoComplete="new-password"
                    data-lpignore="true"
                    className="w-full border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>

              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? "Checking..." : "Check Results"}
                </button>
              </div>
            </form>
          </div>
        )}

        {hasResults && (
          <div className="mx-auto w-full max-w-[1440px]">
            {student ? (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border border-border bg-white px-5 py-4 shadow-sm print:hidden">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand" aria-hidden="true">
                    {`${student.firstName?.[0] || student.name?.[0] || "S"}${student.lastName?.[0] || ""}`.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-foreground">
                      {[student.lastName, student.firstName].filter(Boolean).join(" ") || student.name}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {[student.admissionNo ? `Admission ${student.admissionNo}` : null, student.className].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-muted sm:text-right">
                  <p className="font-medium text-foreground">{school?.name || "School"}</p>
                  <p className="mt-1">{selectedTerm?.name || reportCardData?.term?.name || activeResultsLabel}</p>
                </div>
              </div>
            ) : null}

            <div className="min-w-0 border border-border bg-white p-3 shadow-sm sm:p-5 print:border-0 print:bg-transparent print:p-0 print:shadow-none">
              {visibleResults.length === 0 ? (
                <div className="mx-auto max-w-xl px-5 py-12 text-center print:hidden">
                  <GraduationCap className="mx-auto mb-4 h-12 w-12 text-brand" />
                  <h2 className="text-lg font-semibold text-foreground">No published results yet</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {statusMessage || "There are no published results for this student and term yet. Please check with the school."}
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadData()}
                    className="mt-6 inline-flex h-10 items-center justify-center bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    Check another result
                  </button>
                </div>
              ) : (
                <>
                  {downloadError ? (
                    <div role="alert" className="mb-4 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 print:hidden">
                      {downloadError}
                    </div>
                  ) : null}

                  {reportCardData && selectedAssessmentId ? (
                    <WaecReportCard
                      assessmentId={selectedAssessmentId}
                      pupilId={student?.id}
                      data={reportCardData}
                      onDownloadPDF={handleDownloadPdf}
                      onPrint={() => window.print()}
                      loadSchoolConfig={false}
                    />
                  ) : (
                    <div className="px-5 py-12 text-center print:hidden">
                      <GraduationCap className="mx-auto mb-3 h-10 w-10 text-brand" />
                      <p className="text-sm text-muted">The result is available, but its report card could not be loaded.</p>
                    </div>
                  )}

                  {student?.id ? (
                    <div className="mt-5 flex justify-end border-t border-border pt-4 print:hidden">
                      <Link
                        href={selectedAssessmentId ? `/parent/results/${selectedAssessmentId}/${student.id}` : "/parent/results"}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        Open full report card
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </div>
        )}
      </div></ResultWorkspace>
    </ParentPageShell>
  );
}

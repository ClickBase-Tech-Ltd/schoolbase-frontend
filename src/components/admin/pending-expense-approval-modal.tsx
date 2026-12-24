"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, CircleAlert, Clock3, ReceiptText, X } from "lucide-react";

type PendingExpense = {
  id: string;
  amount: number;
  currency: string;
  description: string | null;
  referenceNumber: string | null;
  transactionDate: string;
  createdAt: string;
  category: { name: string };
  createdByUser: { name: string };
};

function formatAmount(amountMinor: number, currency: string) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).format(amountMinor / 100);
  } catch {
    return `${currency} ${(amountMinor / 100).toLocaleString()}`;
  }
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function PendingExpenseApprovalModal({ enabled }: { enabled: boolean }) {
  const [pendingExpenses, setPendingExpenses] = useState<PendingExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPendingExpenses = useCallback(async () => {
    const response = await fetch("/api/bursar/admin/expense-approvals", {
      cache: "no-store",
      credentials: "include",
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(body?.error || "Could not load expenses awaiting approval.");
    }
    setPendingExpenses(Array.isArray(body?.pendingExpenses) ? body.pendingExpenses : []);
    setError(null);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let mounted = true;
    const refresh = async () => {
      try {
        await loadPendingExpenses();
      } catch (reason) {
        if (mounted) {
          console.error("Pending expense approval load failed:", reason);
          setError(reason instanceof Error ? reason.message : "Could not load expenses awaiting approval.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    void refresh();
    const interval = window.setInterval(() => void refresh(), 30000);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      mounted = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [enabled, loadPendingExpenses]);

  async function approveExpense(expense: PendingExpense) {
    setApproving(true);
    setError(null);
    try {
      const response = await fetch(`/api/bursar/admin/expense-approvals/${encodeURIComponent(expense.id)}/post`, {
        method: "PATCH",
        credentials: "include",
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(body?.error || "Could not approve this expense.");
      }
      setPendingExpenses((current) => current.filter((item) => item.id !== expense.id));
      await loadPendingExpenses();
    } catch (reason) {
      console.error("Expense approval failed:", reason);
      setError(reason instanceof Error ? reason.message : "Could not approve this expense.");
      try {
        await loadPendingExpenses();
      } catch (refreshReason) {
        console.error("Pending expense refresh after approval failed:", refreshReason);
      }
    } finally {
      setApproving(false);
    }
  }

  const currentExpense = pendingExpenses[0];
  const showModal = enabled && !dismissed && Boolean(currentExpense);

  return (
    <>
      {enabled && error && !showModal ? (
        <div role="alert" className="fixed bottom-4 right-4 z-[80] max-w-sm border border-rose-200 bg-white p-4 text-sm text-rose-800 shadow-xl">
          <p className="font-semibold">Expense approvals could not be checked</p>
          <p className="mt-1">{error}</p>
          <button type="button" onClick={() => { setLoading(true); void loadPendingExpenses().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load expenses awaiting approval.")).finally(() => setLoading(false)); }} disabled={loading} className="mt-2 font-semibold underline disabled:opacity-50">
            {loading ? "Checking…" : "Try again"}
          </button>
        </div>
      ) : null}

      {showModal && currentExpense ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 px-4 py-6 backdrop-blur-sm" role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="pending-expense-title" className="my-auto max-h-full w-full max-w-xl overflow-y-auto border border-border bg-surface shadow-2xl">
            <header className="flex items-start justify-between gap-4 border-b border-border bg-amber-50 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-800"><ReceiptText className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-amber-800">Finance approval needed</p>
                  <h2 id="pending-expense-title" className="mt-1 text-xl font-semibold text-foreground">Expense awaiting your review</h2>
                  <p className="mt-1 text-sm text-muted">{pendingExpenses.length} pending expense{pendingExpenses.length === 1 ? "" : "s"}</p>
                </div>
              </div>
              <button type="button" aria-label="Review this expense later" onClick={() => setDismissed(true)} className="grid h-9 w-9 shrink-0 place-items-center text-muted hover:bg-white hover:text-foreground"><X className="h-5 w-5" /></button>
            </header>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="border border-border bg-background p-4">
                  <p className="text-xs font-medium text-muted">Amount</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{formatAmount(currentExpense.amount, currentExpense.currency)}</p>
                </div>
                <div className="border border-border bg-background p-4">
                  <p className="text-xs font-medium text-muted">Category</p>
                  <p className="mt-1 font-semibold text-foreground">{currentExpense.category.name}</p>
                  <p className="mt-1 text-xs text-muted">Expense date: {formatDate(currentExpense.transactionDate)}</p>
                </div>
              </div>
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-xs text-muted">Submitted by</dt><dd className="mt-1 font-medium text-foreground">{currentExpense.createdByUser.name}</dd></div>
                <div><dt className="text-xs text-muted">Submitted</dt><dd className="mt-1 font-medium text-foreground">{formatDate(currentExpense.createdAt)}</dd></div>
                {currentExpense.referenceNumber ? <div><dt className="text-xs text-muted">Reference</dt><dd className="mt-1 font-medium text-foreground">{currentExpense.referenceNumber}</dd></div> : null}
              </dl>
              {currentExpense.description ? <div className="border-l-2 border-brand bg-brand/5 px-4 py-3"><p className="text-xs font-semibold text-muted">Description</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-foreground">{currentExpense.description}</p></div> : null}
              <div className="flex items-start gap-2 border border-sky-200 bg-sky-50 p-3 text-xs leading-5 text-sky-900">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                Approving posts this expense to the accounting ledger. Review the amount and details before continuing.
              </div>
              {error ? <p role="alert" className="flex items-start gap-2 border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />{error}</p> : null}
              <footer className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => setDismissed(true)} className="min-h-11 border border-border px-4 text-sm font-semibold text-muted hover:bg-background">Review later</button>
                <button type="button" onClick={() => void approveExpense(currentExpense)} disabled={approving} className="inline-flex min-h-11 items-center justify-center gap-2 bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50">
                  <Check className="h-4 w-4" />{approving ? "Approving…" : "Approve and post"}
                </button>
              </footer>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

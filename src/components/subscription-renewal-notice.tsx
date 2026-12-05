"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CalendarClock, X } from "lucide-react";

interface RenewalNotice {
  type: "EXPIRING" | "GRACE_PERIOD" | "SUSPENDED";
  title: string;
  message: string;
}

interface SubscriptionStatusResponse {
  subscriptionExpiresAt: string | null;
  renewalNotice: RenewalNotice | null;
}

export default function SubscriptionRenewalNotice({ enabled }: { enabled: boolean }) {
  const [notice, setNotice] = useState<RenewalNotice | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [noticeKey, setNoticeKey] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    async function loadRenewalNotice() {
      try {
        const response = await fetch("/api/admin/subscription/status", {
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Could not load subscription renewal status (${response.status}).`);
        }

        const status = await response.json() as SubscriptionStatusResponse;
        const nextNotice = status.renewalNotice ?? null;
        const key = status.subscriptionExpiresAt
          ? `schoolbase-renewal-notice:${status.subscriptionExpiresAt}`
          : null;
        setNotice(nextNotice);
        setNoticeKey(key);
        setDismissed(Boolean(key && window.sessionStorage.getItem(key) === "dismissed"));
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("[SubscriptionRenewalNotice] Could not load renewal status:", error);
      }
    }

    void loadRenewalNotice();
    return () => controller.abort();
  }, [enabled]);

  if (!enabled || !notice || dismissed) return null;

  const urgent = notice.type !== "EXPIRING";

  return (
    <section
      role={urgent ? "alert" : "status"}
      aria-label="Subscription renewal reminder"
      className={`mb-5 flex flex-col gap-4 border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
        urgent
          ? "border-amber-300 bg-amber-50 text-amber-950"
          : "border-blue-200 bg-blue-50 text-blue-950"
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        {urgent ? (
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        ) : (
          <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
        )}
        <div>
          <h2 className="font-semibold">{notice.title}</h2>
          <p className="mt-1 text-sm leading-5">{notice.message}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
        <Link
          href="/admin/subscribe"
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white transition ${
            urgent ? "bg-amber-800 hover:bg-amber-900" : "bg-brand hover:bg-brand/90"
          }`}
        >
          Renew subscription <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button
          type="button"
          aria-label="Dismiss renewal reminder for this session"
          onClick={() => {
            if (noticeKey) window.sessionStorage.setItem(noticeKey, "dismissed");
            setDismissed(true);
          }}
          className="inline-flex h-9 w-9 items-center justify-center text-current opacity-70 transition hover:opacity-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

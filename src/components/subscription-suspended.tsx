'use client';

import { useRouter } from 'next/navigation';
import { Building2, CreditCard, LifeBuoy } from 'lucide-react';

interface SubscriptionSuspendedProps {
  reason?: string;
  schoolName?: string;
  compact?: boolean;
  showRenewAction?: boolean;
}

export default function SubscriptionSuspended({
  reason,
  schoolName,
  compact = false,
  showRenewAction = true,
}: SubscriptionSuspendedProps) {
  const router = useRouter();

  return (
    <main className={`flex min-h-screen items-center justify-center bg-background px-4 py-10 ${compact ? 'min-h-[420px]' : ''}`}>
      <section role="alert" aria-labelledby="subscription-suspended-title" className="w-full max-w-lg border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Building2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">SchoolBase access paused</p>
        <h1 id="subscription-suspended-title" className="mt-2 text-2xl font-semibold text-foreground">
          Your school subscription is suspended
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          {reason || 'Renew your SchoolBase subscription to restore access to school services, parent portals, and published academic information.'}
        </p>
        {schoolName ? (
          <p className="mt-3 text-sm font-medium text-foreground">{schoolName}</p>
        ) : null}

        <div className={`mt-6 grid gap-3 ${showRenewAction ? 'sm:grid-cols-2' : ''}`}>
          {showRenewAction ? <button
            type="button"
            onClick={() => router.push('/admin/subscribe')}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            Renew subscription
          </button> : null}
          <a
            href="mailto:support@schoolbase.live"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            Contact support
          </a>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, FileText, LifeBuoy, MessageCircle, Search } from "lucide-react";
import { getBackendUrl } from "@/lib/backend-url";
import SupportRequestsClient, { SUPPORT_FAQS } from "./support-client";
import AdminSkeleton from "@/components/ui/skeleton";
import SubscriptionModal from "@/components/subscription-modal";

export type AdminSupportRequestRow = {
  id: string;
  subject: string;
  message: string;
  response?: string | null;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  messages: Array<{
    id: string;
    senderRole: string;
    senderName: string;
    senderEmail?: string | null;
    body: string;
    createdAt: string;
  }>;
  school: {
    id: string;
    name: string;
    country: string;
  } | null;
};

export default function SupportPage() {
  const [requests, setRequests] = useState<AdminSupportRequestRow[]>([]);
  const [activeView, setActiveView] = useState<"help" | "requests">("help");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All topics");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [subscriptionError, setSubscriptionError] = useState<{
    reason?: string;
    schoolName?: string;
  } | null>(null);

  useEffect(() => {
    async function fetchRequests() {
      try {
        const backendUrl = getBackendUrl();
        const response = await fetch(`${backendUrl}/api/admin/support/data`, {
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.status === 403) {
          const data = await response.json();
          if (data?.code === 'SUBSCRIPTION_INACTIVE') {
            setSubscriptionError({
              reason: data.reason || 'Your school subscription is not active.',
              schoolName: data.school?.name,
            });
          }
          return;
        }

        if (response.ok) {
          const data = await response.json();
          setRequests(data.supportRequests || []);
        }
      } catch (error) {
        console.error('Failed to fetch support requests:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRequests();
  }, []);

  const categories = useMemo(
    () => ["All topics", ...Array.from(new Set(SUPPORT_FAQS.map((faq) => faq.category)))],
    [],
  );
  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SUPPORT_FAQS.filter((faq) => {
      const matchesCategory = activeCategory === "All topics" || faq.category === activeCategory;
      const matchesSearch = !query || `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <AdminSkeleton />
      </div>
    );
  }

  if (subscriptionError) {
    return (
      <>
        <div className="space-y-8">
          <div className="rounded-lg border border-border bg-surface p-8 text-center">
            <p className="text-muted">Support requests are not available.</p>
          </div>
        </div>
        <SubscriptionModal reason={subscriptionError.reason} schoolName={subscriptionError.schoolName} />
      </>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-12">
      <div className="mx-auto max-w-7xl space-y-6 px-0 py-4 sm:px-8 sm:py-8 lg:px-12">
        <header className="border border-border bg-surface">
          <div className="flex flex-col justify-between gap-6 bg-gradient-to-br from-brand-light via-surface to-surface px-5 py-7 sm:px-8 sm:py-9 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-brand">
                <LifeBuoy className="h-4 w-4" /> SchoolBase Help Center
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">How can we help?</h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                Find practical answers, message our support team, or follow up on a request.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Support center sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeView === "help"}
                onClick={() => setActiveView("help")}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition ${activeView === "help" ? "border-brand bg-brand text-white" : "border-border bg-surface text-foreground hover:border-brand hover:text-brand"}`}
              >
                <BookOpen className="h-4 w-4" /> Help center
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === "requests"}
                onClick={() => setActiveView("requests")}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition ${activeView === "requests" ? "border-brand bg-brand text-white" : "border-border bg-surface text-foreground hover:border-brand hover:text-brand"}`}
              >
                <FileText className="h-4 w-4" /> My requests
                {requests.length > 0 ? <span className={`rounded-full px-2 py-0.5 text-xs ${activeView === "requests" ? "bg-white/20" : "bg-brand/10 text-brand"}`}>{requests.length}</span> : null}
              </button>
            </div>
          </div>
        </header>

        {activeView === "help" ? (
          <div role="tabpanel" className="space-y-7">
            <section aria-label="Contact support" className="grid gap-4 md:grid-cols-3">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("schoolbase:open-support-chat"))}
                className="group flex min-h-44 flex-col items-start border border-brand bg-brand p-5 text-left text-white transition hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15"><MessageCircle className="h-5 w-5" /></span>
                <span className="mt-4 text-base font-semibold">Chat with support</span>
                <span className="mt-1 flex-1 text-sm leading-5 text-white/80">Send a message and continue the conversation from your SchoolBase account.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Start a chat <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView("requests")}
                className="group flex min-h-44 flex-col items-start border border-border bg-surface p-5 text-left transition hover:border-brand/50 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand"><FileText className="h-5 w-5" /></span>
                <span className="mt-4 text-base font-semibold text-foreground">Track a request</span>
                <span className="mt-1 flex-1 text-sm leading-5 text-muted">Review replies, status, and the full history of your support requests.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">View my requests <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </button>

              <a
                href="https://wa.me/2349032250338"
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-44 flex-col items-start border border-border bg-surface p-5 transition hover:border-brand/50 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><MessageCircle className="h-5 w-5" /></span>
                <span className="mt-4 text-base font-semibold text-foreground">Contact us on WhatsApp</span>
                <span className="mt-1 flex-1 text-sm leading-5 text-muted">Choose WhatsApp if you prefer to contact our team outside the support inbox.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">Open WhatsApp <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </a>
            </section>

            <section className="border border-border bg-surface">
              <div className="border-b border-border px-5 py-5 sm:px-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[.14em] text-brand">Knowledge base</p>
                    <h2 className="mt-1 text-xl font-semibold text-foreground">Browse help articles</h2>
                    <p className="mt-1 text-sm text-muted">Search common questions about setting up and running your school.</p>
                  </div>
                  <label className="relative block w-full sm:max-w-sm">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search help articles"
                      aria-label="Search help articles"
                      className="w-full border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </label>
                </div>
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Filter help articles by topic">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={activeCategory === category}
                      className={`shrink-0 border px-3 py-1.5 text-xs font-semibold transition ${activeCategory === category ? "border-brand bg-brand/10 text-brand" : "border-border text-muted hover:border-brand/40 hover:text-brand"}`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-border">
                {filteredFaqs.length ? filteredFaqs.map((faq) => {
                  const isOpen = openQuestion === faq.question;
                  return (
                    <article key={faq.question} className="px-5 sm:px-6">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenQuestion(isOpen ? null : faq.question)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span>
                          <span className="block text-[11px] font-semibold uppercase tracking-wide text-brand">{faq.category}</span>
                          <span className="mt-1 block text-sm font-semibold text-foreground">{faq.question}</span>
                        </span>
                        <ChevronDown className={`h-4 w-4 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen ? <p className="max-w-4xl pb-4 pr-8 text-sm leading-6 text-muted">{faq.answer}</p> : null}
                    </article>
                  );
                }) : (
                  <div className="px-5 py-10 text-center sm:px-6">
                    <Search className="mx-auto h-5 w-5 text-muted" />
                    <p className="mt-3 text-sm font-semibold text-foreground">No articles found</p>
                    <p className="mt-1 text-sm text-muted">Try another search, or message our support team for help.</p>
                    <button type="button" onClick={() => window.dispatchEvent(new Event("schoolbase:open-support-chat"))} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                      <MessageCircle className="h-4 w-4" /> Chat with support
                    </button>
                  </div>
                )}
              </div>
            </section>

            <p className="flex items-start gap-2 text-xs leading-5 text-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Support conversations and requests are linked to your account so you can return to them later.
            </p>
          </div>
        ) : (
          <section role="tabpanel">
            <SupportRequestsClient initialRequests={requests} />
          </section>
        )}
      </div>
    </main>
  );
}

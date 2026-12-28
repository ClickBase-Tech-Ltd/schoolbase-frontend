import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { ResourceSearch } from "./resource-search";
import { resourceArticles } from "./data";
import { siteOgImage, siteUrl } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "School Resources | Practical Guides for School Teams",
  description: "Practical, original guides for school fees, records, admissions, assessment, finance and administration for school teams in West Africa.",
  alternates: { canonical: `${siteUrl}/resources` },
  openGraph: {
    title: "School Resources | SchoolBase",
    description: "Practical guides for school operations, academic reporting and finance.",
    url: `${siteUrl}/resources`,
    siteName: "SchoolBase",
    type: "website",
    images: [{ url: siteOgImage, width: 1200, height: 630, alt: "SchoolBase educational resources" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "School Resources | SchoolBase",
    description: "Practical guides for school operations, academic reporting and finance.",
    images: [siteOgImage],
  },
};

export default function ResourcesPage() {
  const summaries = resourceArticles.map(({ slug, title, description, category, readingTime, publishedAt }) => ({
    slug,
    title,
    description,
    category,
    readingTime,
    publishedAt,
  }));

  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border bg-[#f6faff]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="font-medium text-foreground">Resources</span>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> SchoolBase learning centre
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
                Practical resources for better-run schools.
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
                Clear, useful guidance for school leaders, teachers and administrators working through fees, records, admissions, assessment and everyday operations.
              </p>
            </div>
            <aside className="border-l-2 border-brand bg-white p-5 text-sm leading-6 text-muted">
              <ShieldCheck className="h-5 w-5 text-brand" aria-hidden="true" />
              <p className="mt-3 font-semibold text-foreground">Written for real school workflows</p>
              <p className="mt-2">Country-specific rules can change. We identify where local verification is important.</p>
              <Link href="/about" className="mt-3 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                About SchoolBase <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16" aria-label="Browse educational resources">
        <ResourceSearch articles={summaries} />
        <p className="mt-12 border-t border-border pt-6 text-sm leading-6 text-muted">
          These guides provide general operational information, not legal, tax, accounting or education-authority advice. Confirm requirements with current official sources for your school and location.
        </p>
      </section>

      <section className="border-y border-border bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Want to explore the SchoolBase platform?</h2>
            <p className="mt-1 text-sm leading-6 text-muted">See how school administration, finance, academics and parent workflows fit together.</p>
          </div>
          <Link href="/platform" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover">
            Explore the platform <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

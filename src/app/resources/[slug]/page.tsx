import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { AdSenseSlot } from "@/components/adsense-slot";
import { getResourceBySlug, resourceArticles } from "../data";
import { siteOgImage, siteUrl } from "@/lib/site-seo";

export async function generateStaticParams() {
  return resourceArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) return { title: "Resource Not Found | SchoolBase", robots: { index: false, follow: false } };

  const url = `${siteUrl}/resources/${article.slug}`;
  return {
    title: `${article.title} | SchoolBase Resources`,
    description: article.description,
    alternates: { canonical: url },
    authors: [{ name: "SchoolBase Editorial Team", url: `${siteUrl}/about` }],
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: "SchoolBase",
      type: "article",
      publishedTime: new Date(article.publishedAt).toISOString(),
      modifiedTime: article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
      authors: [`${siteUrl}/about`],
      section: article.category,
      images: [{ url: siteOgImage, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [siteOgImage],
    },
  };
}

function Breadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="hover:text-brand">Home</Link>
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
      <Link href="/resources" className="hover:text-brand">Resources</Link>
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span aria-current="page" className="font-medium text-foreground">{title}</span>
    </nav>
  );
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) notFound();

  const relatedArticles = article.relatedSlugs
    .map((relatedSlug) => getResourceBySlug(relatedSlug))
    .filter((relatedArticle) => relatedArticle !== undefined);
  const url = `${siteUrl}/resources/${article.slug}`;
  const datePublished = new Date(article.publishedAt).toISOString();
  const articleWords = article.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])]).join(" ");
  const wordCount = articleWords.split(/\s+/).filter(Boolean).length;
  const structuredData = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: article.title,
      description: article.description,
      image: [`${siteUrl}/opengraph-image.png`],
      datePublished,
      dateModified: article.updatedAt ? new Date(article.updatedAt).toISOString() : datePublished,
      author: { "@type": "Organization", name: "SchoolBase Editorial Team", url: `${siteUrl}/about` },
      publisher: {
        "@type": "Organization",
        name: "SchoolBase",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` },
      },
      articleSection: article.category,
      wordCount,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${siteUrl}/resources` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ]).replace(/</g, "\\u003c");

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <section className="border-b border-border bg-[#f6faff]">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <Breadcrumbs title={article.title} />
          <p className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            <BookOpen className="h-4 w-4" aria-hidden="true" /> {article.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{article.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-sm text-muted">
            <span>{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={datePublished}>{article.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>SchoolBase Editorial Team</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:py-16">
        <article className="min-w-0">
          <div className="mb-10 border-l-2 border-brand bg-white p-5 text-sm leading-7 text-muted">
            General operational guidance for school teams. Requirements and policies vary by school and location; verify current official guidance before making decisions.
          </div>
          <div className="space-y-10">
            {article.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index}`}>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-8 text-foreground/85">
                  {section.paragraphs.map((paragraph, index) => <p key={`${section.heading}-${index}`}>{paragraph}</p>)}
                </div>
                {section.bullets ? (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-foreground/85">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <AdSenseSlot slug={article.slug} />

          <section className="mt-12 border-t border-border pt-8">
            <h2 className="text-2xl font-bold text-foreground">Frequently asked questions</h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {article.faqs.map(({ question, answer }) => (
                <section key={question} className="py-5">
                  <h3 className="font-semibold text-foreground">{question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{answer}</p>
                </section>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-lg bg-brand px-6 py-7 text-white sm:px-8">
            <h2 className="text-xl font-bold">Make school workflows easier to manage</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">Explore how SchoolBase connects school administration, fees, academics and parent communication.</p>
            <Link href="/platform" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-brand hover:bg-blue-50">
              Explore SchoolBase <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          {relatedArticles.length ? (
            <section className="mt-12 border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground">Related resources</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedArticles.map((relatedArticle) => (
                  <Link key={relatedArticle.slug} href={`/resources/${relatedArticle.slug}`} className="group border border-border bg-white p-5 hover:border-brand/50">
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand">{relatedArticle.category}</span>
                    <span className="mt-2 block font-semibold text-foreground group-hover:text-brand">{relatedArticle.title}</span>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand">Read guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <Link href="/resources" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Browse all resources
          </Link>
        </article>

        <aside className="h-fit border border-border bg-white p-5 lg:sticky lg:top-6">
          <h2 className="font-semibold text-foreground">In this guide</h2>
          <nav aria-label="Article sections" className="mt-3">
            <ul className="space-y-2 text-sm leading-6 text-muted">
              {article.sections.map((section, index) => (
                <li key={section.heading}><a href={`#section-${index}`} className="hover:text-brand">{section.heading}</a></li>
              ))}
            </ul>
          </nav>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-brand hover:underline">
            Contact our team <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </main>
  );
}

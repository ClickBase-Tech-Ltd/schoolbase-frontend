"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ResourceArticle } from "./data";

type ResourceSummary = Pick<
  ResourceArticle,
  "slug" | "title" | "description" | "category" | "readingTime" | "publishedAt"
>;

export function ResourceSearch({ articles }: { articles: ResourceSummary[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const categories = ["All topics", ...new Set(articles.map((article) => article.category))];
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === "All topics" || article.category === category;
      const searchableText = `${article.title} ${article.description} ${article.category}`.toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [articles, category, query]);

  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          Search resources
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try fees, results or admissions"
            className="min-h-12 rounded-lg border border-border bg-white px-4 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          Topic
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-h-12 rounded-lg border border-border bg-white px-4 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          >
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {filteredArticles.length} {filteredArticles.length === 1 ? "resource" : "resources"}
      </p>
      {filteredArticles.length ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="flex h-full flex-col border border-border bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{article.category}</p>
              <h2 className="mt-3 text-xl font-semibold leading-snug text-foreground">
                <Link href={`/resources/${article.slug}`} className="hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted">{article.description}</p>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted">
                <span>{article.readingTime}</span>
                <time dateTime={new Date(article.publishedAt).toISOString()}>{article.publishedAt}</time>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-4 border border-border bg-white p-6 text-muted">
          No resources match those filters. Try a different search or topic.
        </p>
      )}
    </>
  );
}

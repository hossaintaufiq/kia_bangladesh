"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NEWS_ARTICLES, type NewsArticle } from "@/data/kia-bd";

const CATEGORIES = [
  "All",
  "Bangladesh",
  "Safety & Tech",
  "Ownership Guides",
  "Global",
] as const;

export default function NewsroomFeed() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  const filtered =
    category === "All"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

  const [lead, ...rest] = filtered;

  return (
    <section className="bg-white px-6 py-20 md:px-12 lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter newsroom stories"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-midnight/15 pb-5"
        >
          {CATEGORIES.map((c) => {
            const selected = c === category;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategory(c)}
                className={`relative pt-2 text-sm transition-colors ${
                  selected
                    ? "font-bold text-midnight"
                    : "font-normal text-midnight/55 hover:text-midnight"
                }`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                    selected ? "bg-kia-red opacity-100" : "opacity-0"
                  }`}
                />
                {c}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Article */}
        {lead && (
          <article className="mt-12 grid items-center gap-10 border-b border-midnight/15 pb-16 lg:grid-cols-12 lg:gap-14">
            <button
              type="button"
              onClick={() => setActiveArticle(lead)}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-midnight text-left lg:col-span-7"
            >
              <Image
                src={lead.image}
                alt={lead.title}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1100ms] ease-premium group-hover:scale-105"
              />
            </button>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                {lead.category} · {lead.date}
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.9rem)] font-light leading-[1.1] tracking-tight text-midnight">
                {lead.title}
              </h2>
              <p className="mt-5 text-lg font-light leading-relaxed text-midnight/75">
                {lead.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setActiveArticle(lead)}
                className="btn btn-dark mt-8"
              >
                Read full story
              </button>
            </div>
          </article>
        )}

        {/* Remaining Articles Grid */}
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col border-b border-midnight/15 pb-8"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-midnight text-left"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1100ms] ease-premium group-hover:scale-105"
                />
              </button>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-ash">
                {article.category} · {article.date}
              </p>
              <h3 className="mt-2 text-2xl font-light leading-snug tracking-tight text-midnight">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="text-left hover:underline"
                >
                  {article.title}
                </button>
              </h3>
              <p className="mt-3 flex-1 text-base font-light leading-relaxed text-midnight/75">
                {article.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="link-draw mt-5 self-start pb-0.5 text-sm font-bold text-midnight"
              >
                Read article
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-midnight/75 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white text-midnight shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-midnight">
              <Image
                src={activeArticle.image}
                alt={activeArticle.title}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-midnight/80 text-xl text-white backdrop-blur hover:bg-midnight"
              >
                ×
              </button>
            </div>
            <div className="p-8 md:p-12">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                {activeArticle.category} · {activeArticle.date}
              </p>
              <h2
                id="article-modal-title"
                className="mt-3 text-3xl font-light leading-tight tracking-tight md:text-4xl"
              >
                {activeArticle.title}
              </h2>
              <div className="mt-6 space-y-5 text-lg font-light leading-relaxed text-midnight/85">
                {activeArticle.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-3 border-t border-midnight/15 pt-8">
                <Link
                  href="/vehicles"
                  onClick={() => setActiveArticle(null)}
                  className="btn btn-dark"
                >
                  Explore Kia vehicles
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="btn btn-light border border-midnight/25"
                >
                  Back to newsroom
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { Suspense, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BLOG_POSTS } from "@/data/blog";

const CATEGORIES = ["All", "AI Health", "Growth Guides", "Parenting Tips"] as const;

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function BlogPageContent() {
  const shouldReduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") ?? "");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Filter posts based on search input and active category
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <main className="flex-1 bg-brand-white">
      {/* Blog Hero section */}
      <section className="relative overflow-hidden py-12 lg:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-brand-sky/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate"
          >
            Little Angel Pediatric Journal
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl"
          >
            Insights for healthy babies.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate"
          >
            Pediatric health updates, parenting resources, and developmental insights written by medical professionals and tech specialists.
          </motion.p>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-brand-navy/5 pb-8 md:flex-row md:items-center md:justify-between md:gap-12">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition-all duration-300 ${isActive
                      ? "bg-brand-navy text-brand-white shadow-md shadow-brand-navy/15"
                      : "bg-brand-gray text-brand-navy/70 hover:bg-brand-navy/5 hover:text-brand-navy"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-brand-navy/10 bg-brand-white py-2.5 pl-10 pr-5 text-sm text-brand-navy shadow-sm transition-all focus:border-brand-sky focus:outline-none"
            />
            <svg
              className="absolute left-3.5 top-3 h-4 w-4 text-brand-slate"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="mt-12">
          {filteredPosts.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${searchQuery}`}
              initial={shouldReduceMotion ? false : "hidden"}
              animate="show"
              variants={containerVariants}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.slug}
                  variants={cardVariants}
                  whileHover={shouldReduceMotion ? {} : { y: -6, boxShadow: "0 20px 40px -15px rgba(16,41,77,0.12)" }}
                  className="flex flex-col overflow-hidden rounded-3xl border border-brand-navy/5 bg-brand-white transition-all duration-300"
                >
                  <Link href={`/blog/${post.slug}`} className="group relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-full bg-brand-sky/25 px-2.5 py-1 text-brand-navy">
                        {post.category}
                      </span>
                      <span className="text-brand-slate">{post.readTime}</span>
                    </div>

                    <h2 className="font-heading mt-4 text-xl font-bold leading-snug text-brand-navy hover:text-brand-sky">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-brand-navy/5 pt-4">
                      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-brand-gray border border-brand-navy/5">
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      </div>
                      <div className="text-xs">
                        <span className="block font-bold text-brand-navy">{post.author.name}</span>
                        <span className="block text-[10px] text-brand-slate">{post.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-14 text-center"
            >
              <svg
                className="mx-auto h-12 w-12 text-brand-slate opacity-40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-heading mt-4 text-lg font-bold text-brand-navy">No articles found</h3>
              <p className="mt-2 text-sm text-brand-slate">Try searching other key terms or clearing the search query.</p>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={null}>
      <BlogPageContent />
    </Suspense>
  );
}

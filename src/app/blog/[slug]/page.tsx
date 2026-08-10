"use client";

import { use, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9c0-.3.2-.5.5-.5H14z",
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    path: "M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1-1.5-1.6-4-1.7-5.6-.2-1 1-1.5 2.4-1.2 3.8C8.3 8.6 5 6.9 2.8 4.1c-.4.7-.6 1.4-.6 2.2 0 1.5.8 2.8 1.9 3.6-.7 0-1.4-.2-2-.5v.1c0 2.1 1.5 3.8 3.4 4.2-.6.2-1.3.2-1.9.1.5 1.7 2.1 2.9 4 3-1.5 1.2-3.4 1.9-5.3 1.9-.3 0-.7 0-1-.1 2 1.3 4.3 2 6.6 2 8 0 12.3-6.6 12.3-12.3v-.6c.9-.6 1.6-1.3 2.2-2.1z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 7a5 5 0 110 10 5 5 0 010-10zm5.4-1.4a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 4c-2.2 0-2.5 0-3.4.1-.9 0-1.5.2-2 .4-.6.2-1 .5-1.5 1s-.7.9-1 1.5c-.2.5-.3 1.1-.4 2C3.6 9.9 3.6 10.2 3.6 12s0 2.1.1 3c0 .9.2 1.5.4 2 .2.6.5 1 1 1.5s.9.7 1.5 1c.5.2 1.1.3 2 .4.9 0 1.2.1 3 .1s2.1 0 3-.1c.9 0 1.5-.2 2-.4.6-.2 1-.5 1.5-1s.7-.9 1-1.5c.2-.5.3-1.1.4-2 0-.9.1-1.2.1-3s0-2.1-.1-3c0-.9-.2-1.5-.4-2-.2-.6-.5-1-1-1.5s-.9-.7-1.5-1c-.5-.2-1.1-.3-2-.4C14.1 4 13.8 4 12 4z",
  },
];

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M16.365 1.43c0 1.14-.462 2.15-1.217 2.91-.83.85-2.19 1.5-3.29 1.41-.14-1.1.44-2.24 1.19-2.98.83-.85 2.28-1.48 3.32-1.34zM20.6 17.05c-.53 1.22-.79 1.77-1.47 2.85-.95 1.51-2.29 3.39-3.95 3.4-1.47.02-1.85-.96-3.85-.95-2 .01-2.42.97-3.9.95-1.66-.02-2.93-1.72-3.88-3.23-2.66-4.22-2.94-9.17-1.3-11.81 1.17-1.87 3.01-2.97 4.74-2.97 1.76 0 2.86 1 4.32 1 1.4 0 2.26-1 4.32-1 1.5 0 3.1.82 4.24 2.24-3.73 2.04-3.13 7.36.73 9.52z" />
    </svg>
  );
}

function BlogSidebar({ recentPosts }: { recentPosts: BlogPost[] }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/blog?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="space-y-8">
        {/* Search */}
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-full border border-brand-navy/10 bg-brand-white py-2.5 pl-10 pr-5 text-sm text-brand-navy shadow-sm transition-all focus:border-brand-sky focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute left-3.5 top-3 text-brand-slate"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        {/* Recent Posts */}
        {recentPosts.length > 0 && (
          <div className="rounded-3xl border border-brand-navy/5 bg-brand-gray/20 p-6">
            <h3 className="font-heading text-lg font-bold text-brand-navy">Recent Posts</h3>
            <ul className="mt-5 space-y-4">
              {recentPosts.map((rPost) => (
                <li key={rPost.slug} className="border-b border-brand-navy/5 pb-4 last:border-0 last:pb-0">
                  <Link
                    href={`/blog/${rPost.slug}`}
                    className="text-sm font-semibold leading-snug text-brand-navy transition-colors hover:text-brand-sky"
                  >
                    {rPost.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy/70 ring-1 ring-brand-navy/10 transition-all hover:-translate-y-0.5 hover:bg-brand-sky/25 hover:text-brand-navy"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d={social.path} />
              </svg>
            </a>
          ))}
        </div>

        {/* Download App CTA */}
        <div className="rounded-3xl bg-brand-navy p-6 text-brand-white">
          <h3 className="font-heading text-lg font-bold">Download the LAM Child Health App</h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-white/70">
            Start monitoring your child&apos;s health today! Little Angel Medical helps you track growth and milestones.
          </p>
          <a
            href="#app"
            className="mt-5 flex items-center gap-2.5 rounded-full bg-brand-white px-5 py-2.5 text-brand-navy shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <AppleIcon />
            <span className="flex flex-col leading-none">
              <span className="text-[10px] font-medium">Download on the</span>
              <span className="text-base font-semibold">App Store</span>
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}

export default function BlogDetailPage({ params }: PageProps) {
  const shouldReduceMotion = useReducedMotion();
  const resolvedParams = use(params);
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  // Recommendations: Related articles (exclude active article)
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return BLOG_POSTS.filter((p) => p.slug !== post.slug)
      .slice(0, 2);
  }, [post]);

  // Sidebar: recent posts (exclude active article)
  const recentPosts = useMemo(() => {
    if (!post) return [];
    return BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);
  }, [post]);

  if (!post) {
    notFound();
  }

  // Simple renderer to style header markdown, bullet points, and ordered lists
  const renderedBody = post.content.split("\n\n").map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("###")) {
      return (
        <h3 key={idx} className="font-heading mt-8 text-2xl font-bold text-brand-navy first:mt-0">
          {trimmed.replace("###", "").trim()}
        </h3>
      );
    }

    if (trimmed.startsWith("*")) {
      const items = trimmed.split("\n").map((li) => li.replace(/^\*\s*/, "").trim());
      return (
        <ul key={idx} className="my-6 list-disc pl-6 space-y-2.5 text-base leading-relaxed text-brand-slate">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }

    if (trimmed.match(/^\d+\./)) {
      const items = trimmed.split("\n").map((li) => li.replace(/^\d+\.\s*/, "").trim());
      return (
        <ol key={idx} className="my-6 list-decimal pl-6 space-y-2.5 text-base leading-relaxed text-brand-slate">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={idx} className="mt-5 text-base leading-relaxed text-brand-slate first:mt-0">
        {trimmed}
      </p>
    );
  });

  return (
    <main className="flex-1 bg-brand-white">
      {/* Blog Details Header */}
      <section className="relative overflow-hidden py-10 lg:py-14">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {/* Back button */}
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-navy/70 transition-colors hover:text-brand-navy"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Articles
          </Link>

          <div className="mt-8">
            <span className="rounded-full bg-brand-sky/25 px-3 py-1.5 text-xs font-semibold text-brand-navy">
              {post.category}
            </span>
            <h1 className="font-heading mt-6 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] leading-[1.2]">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-brand-slate leading-relaxed font-medium">
              {post.excerpt}
            </p>

            {/* Author Profile */}
            <div className="mt-8 flex items-center gap-3 border-t border-brand-navy/5 pt-6">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-gray border border-brand-navy/5">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                  sizes="44px"
                />
              </div>
              <div className="text-xs">
                <span className="block font-bold text-brand-navy text-sm">{post.author.name}</span>
                <span className="block text-brand-slate mt-0.5">{post.author.role}</span>
              </div>
              <div className="ml-auto text-right text-xs text-brand-slate">
                <span className="block font-medium">{post.date}</span>
                <span className="block mt-0.5">{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner, Article Body, and Sidebar */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 lg:grid lg:grid-cols-[1fr_336px] lg:items-start lg:gap-12 lg:px-8 lg:py-14">
        <div>
          {/* Featured Banner Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-[2.5rem] shadow-xl ring-1 ring-brand-navy/5"
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
            />
          </motion.div>

          {/* Article Content Body */}
          <article className="prose mt-14 max-w-none text-brand-navy">
            {renderedBody}
          </article>
        </div>

        <div className="mt-12 lg:mt-0">
          <BlogSidebar recentPosts={recentPosts} />
        </div>
      </section>

      {/* Related Articles Recommender */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-12 lg:py-16">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h3 className="font-heading text-xl font-bold text-brand-navy">Related Articles</h3>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {relatedPosts.map((rPost) => (
                <div key={rPost.slug} className="group flex flex-col rounded-3xl border border-brand-navy/5 bg-brand-white p-5 transition-all hover:-translate-y-1 hover:shadow-md">
                  <Link href={`/blog/${rPost.slug}`} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-50">
                    <Image
                      src={rPost.image}
                      alt={rPost.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                      sizes="350px"
                    />
                  </Link>
                  <span className="mt-4 inline-block text-[11px] font-bold text-brand-slate uppercase tracking-wider">
                    {rPost.category}
                  </span>
                  <h4 className="font-heading mt-2 text-base font-bold text-brand-navy group-hover:text-brand-sky">
                    <Link href={`/blog/${rPost.slug}`}>{rPost.title}</Link>
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

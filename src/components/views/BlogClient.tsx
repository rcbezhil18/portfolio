"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { getBlogs, type Blog } from "@/lib/supabase";
import { CURATED_BLOGS } from "@/data/curated-v1-seed";
import { EmptyState } from "@/components/ui/EmptyState";

export default function BlogClient({
  initialBlogs = CURATED_BLOGS,
}: {
  initialBlogs?: Blog[];
}) {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;
    getBlogs().then((data) => {
      if (active) setBlogs(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = ["All", ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filtered = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      blog.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Writings
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Technical Blog</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Deep-dives into backend &amp; system design, edge AI optimization, and full-stack architecture by Ezhilarasan M (Ezhil).
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/5 pb-3 sm:pb-4">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                activeCategory === cat
                  ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                  : "bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs flex items-center border border-white/10 rounded-full bg-slate-950/40 px-3.5 sm:px-4 py-2 text-sm">
          <Search className="w-4 h-4 text-white/40 mr-2 shrink-0" />
          <label htmlFor="blog-search" className="sr-only">
            Search technical articles
          </label>
          <input
            id="blog-search"
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow bg-transparent text-white placeholder-white/30 outline-none text-sm sm:text-xs"
          />
        </div>
      </div>

      <motion.div layout className="space-y-4 sm:space-y-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((blog) => (
            <motion.article
              key={blog.slug}
              layout
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="group p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 hover:border-violet-500/30 transition-all shadow-lg backdrop-blur-md flex flex-col justify-between space-y-3 sm:space-y-4"
            >
              <div className="space-y-2 sm:space-y-3">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-white/75 font-light">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {blog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {blog.readTime}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-wider sm:ml-auto">
                    {blog.category}
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white group-hover:text-violet-300 transition-colors leading-snug">
                  {blog.title}
                </h2>
                <p className="text-xs text-white/60 leading-relaxed font-light line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2.5 sm:pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium text-white/75 bg-white/5 px-2 py-0.5 rounded"
                    >
                      #{tag.toLowerCase()}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 group-hover:translate-x-0.5 transition-all"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <EmptyState
          title="No Matching Articles"
          description="Clear the search query or switch category tabs to view all engineering deep-dives."
          actionLabel="Reset Search & Filters"
          onAction={() => {
            setActiveCategory("All");
            setSearch("");
          }}
        />
      )}
    </div>
  );
}

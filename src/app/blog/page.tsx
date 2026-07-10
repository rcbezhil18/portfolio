"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { getBlogs, Blog } from "@/lib/supabase";

const categories = ["All", "Design & UX", "Full Stack Development"];

export default function BlogIndex() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      const data = await getBlogs();
      setBlogs(data);
      setLoading(false);
    };
    fetchBlogs();
  }, []);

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
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Writings
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Technical Blog
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          Deep-dives into systems engineering, performance optimization, and front-end system design.
        </p>
      </div>

      {/* Search & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                activeCategory === cat
                  ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                  : "bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs flex items-center border border-white/10 rounded-full bg-slate-950/40 px-4 py-2 text-sm">
          <Search className="w-4 h-4 text-white/40 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow bg-transparent text-white placeholder-white/30 outline-none text-xs"
          />
        </div>
      </div>

      {/* Blogs List */}
      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Fetching articles...
        </div>
      ) : (
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((blog, idx) => (
              <motion.article
                key={blog.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group p-6 rounded-3xl border border-white/10 bg-slate-950/40 hover:border-violet-500/30 transition-all shadow-lg backdrop-blur-md flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-white/40 font-light">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                    <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest ml-auto">
                      {blog.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed font-light">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {blog.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium text-white/40 bg-white/5 px-2 py-0.5 rounded"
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
      )}

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <div className="py-24 text-center text-sm text-white/40">
          No articles match your search filter.
        </div>
      )}
    </div>
  );
}

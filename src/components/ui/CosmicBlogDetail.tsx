"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { getBlogBySlug, type Blog } from "@/lib/supabase";

export default function CosmicBlogDetail({ slug }: { slug: string }) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getBlogBySlug(slug).then((res) => {
      if (active) {
        setBlog(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center text-white/50 text-sm">
        Loading article...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="text-3xl font-black text-white">Article Not Found</h1>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>
      </div>
    );
  }

  const renderContent = (content: string) =>
    content.split("\n\n").map((block, idx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="text-xl sm:text-2xl font-bold text-white pt-6 pb-2 first:pt-0">
            {trimmed.replace("## ", "")}
          </h2>
        );
      }
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={idx} className="text-lg font-bold text-white pt-4 pb-1">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }
      if (trimmed.startsWith("```")) {
        const lines = trimmed.split("\n");
        const code = lines.slice(1, lines.length - 1).join("\n");
        return (
          <pre
            key={idx}
            className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs overflow-x-auto text-cyan-300 leading-relaxed my-4"
          >
            <code>{code}</code>
          </pre>
        );
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <ul key={idx} className="list-disc pl-6 space-y-2 text-sm text-white/70">
            {trimmed.split("\n").map((line, li) => (
              <li key={li}>{line.replace(/^[-*]\s+/, "")}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
          {trimmed}
        </p>
      );
    });

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <header className="space-y-4 border-b border-white/10 pb-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded">
          {blog.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{blog.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-white/40 font-mono">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {blog.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {blog.readTime}
          </span>
        </div>
      </header>

      <div className="space-y-5">{renderContent(blog.content)}</div>

      <div className="border-t border-white/10 pt-6 flex flex-wrap gap-2">
        {blog.tags.map((t, i) => (
          <span
            key={i}
            className="text-xs text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5"
          >
            <Tag className="w-3 h-3 text-violet-400" />
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

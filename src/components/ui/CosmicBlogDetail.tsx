"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Check, Clock, Copy, Tag } from "lucide-react";
import { getBlogBySlug, type Blog } from "@/lib/supabase";
import { BlogDetailSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/ToastProvider";

export default function CosmicBlogDetail({
  slug,
  initialBlog = null,
}: {
  slug: string;
  initialBlog?: Blog | null;
}) {
  const [blog, setBlog] = useState<Blog | null>(initialBlog);
  const [loading, setLoading] = useState(!initialBlog);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    getBlogBySlug(slug).then((res) => {
      if (active) {
        if (res) setBlog(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const handleCopyCode = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIdx(idx);
      showToast("Copied code snippet", "success");
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      showToast("Copy unavailable in this browser context", "error");
    }
  };

  if (loading) {
    return <BlogDetailSkeleton />;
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

  const renderInline = (text: string) => {
    const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith("**") && tok.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-white">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      if (tok.startsWith("`") && tok.endsWith("`")) {
        return (
          <code key={i} className="px-1.5 py-0.5 rounded bg-white/10 text-violet-300 font-mono text-[0.85em]">
            {tok.slice(1, -1)}
          </code>
        );
      }
      return tok;
    });
  };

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
        const isCopied = copiedIdx === idx;
        return (
          <div key={idx} className="relative my-4 group">
            <button
              type="button"
              onClick={() => void handleCopyCode(code, idx)}
              aria-label="Copy code snippet"
              className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {isCopied ? "Copied!" : "Copy"}
            </button>
            <pre className="p-3.5 sm:p-4 pr-20 rounded-xl bg-slate-950 border border-white/10 font-mono text-[11px] sm:text-xs overflow-x-auto text-cyan-300 leading-relaxed">
              <code className="whitespace-pre-wrap sm:whitespace-pre break-words">{code}</code>
            </pre>
          </div>
        );
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <ul key={idx} className="list-disc pl-6 space-y-2 text-sm text-white/70">
            {trimmed.split("\n").map((line, li) => (
              <li key={li}>{renderInline(line.replace(/^[-*]\s+/, ""))}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
          {renderInline(trimmed)}
        </p>
      );
    });

  return (
    <article className="max-w-3xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-white/55 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <header className="space-y-3 sm:space-y-4 border-b border-white/10 pb-5 sm:pb-8">
        <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-0.5 rounded">
          {blog.category}
        </span>
        <h1 className="text-xl sm:text-4xl font-black text-white leading-tight">{blog.title}</h1>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] sm:text-xs text-white/75 font-mono">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {blog.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {blog.readTime}
          </span>
          <span>By Ezhilarasan M (Ezhil)</span>
        </div>
      </header>

      <div className="space-y-5">{renderContent(blog.content)}</div>

      <div className="border-t border-white/10 pt-6 flex flex-wrap gap-2">
        {blog.tags.map((t) => (
          <span
            key={t}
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

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { getBlogBySlug, getBlogs } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for the articles
export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((b) => ({
    slug: b.slug
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  // Simple, safe parser to render mock Markdown formatting without heavy bundle libraries
  const renderContent = (content: string) => {
    return content.split("\n\n").map((block, idx) => {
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
        // Strip code ticks and language flag
        const lines = trimmed.split("\n");
        const code = lines.slice(1, lines.length - 1).join("\n");
        return (
          <pre key={idx} className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs overflow-x-auto text-cyan-300 leading-relaxed my-4">
            <code>{code}</code>
          </pre>
        );
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split("\n");
        return (
          <ul key={idx} className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-white/70 font-light my-2">
            {items.map((item, iIdx) => (
              <li key={iIdx}>
                {item.replace(/^[-*]\s+/, "")}
              </li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-8">
      {/* Back Button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blog
      </Link>

      {/* Meta Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4 text-xs text-white/40 font-light">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-violet-400" />
            {blog.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            {blog.readTime}
          </span>
          <span className="text-[10px] font-semibold text-violet-300 bg-violet-950/40 px-2.5 py-0.5 rounded border border-violet-900/40 uppercase tracking-widest ml-auto">
            {blog.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {blog.title}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 border-y border-white/5 py-4">
          {blog.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/5"
            >
              <Tag className="w-3 h-3 text-cyan-400" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Post Content */}
      <div className="space-y-6 pt-2">
        {renderContent(blog.content)}
      </div>

      {/* Article footer sign-off */}
      <div className="border-t border-white/15 pt-8 mt-12 text-center space-y-2 select-none">
        <p className="text-sm font-semibold text-white">Ezhilarasan M</p>
        <p className="text-xs text-white/40 font-light">Software Engineer | Full Stack Developer</p>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowUp, Mail, Heart } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/5 bg-black/20 backdrop-blur-md py-8 mt-16 select-none relative z-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-1 text-center md:text-left">
          <p className="text-sm font-bold text-white tracking-wider">ezhil.tech</p>
          <p className="text-[10px] text-white/40 font-light">Ezhilarasan M · Computer Science Student &amp; Engineer</p>
        </div>

        {/* Links Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/50">
          <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="/skills" className="hover:text-white transition-colors">Skills</Link>
          <Link href="/blog" className="hover:text-white transition-colors">Articles</Link>
          <Link href="/resume" className="hover:text-white transition-colors">Resume</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        {/* Contact Icons & Back to Top */}
        <div className="flex items-center gap-4">
          <div className="flex gap-3 text-white/40">
            <a
              href="https://github.com/rcbezhil18"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/ezhilarasan--m"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:mu8754263278@gmail.com"
              className="hover:text-white transition-colors"
              title="Email Address"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all cursor-pointer shadow-md"
            title="Scroll Back to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-6 mt-6 border-t border-white/5 text-center text-[10px] text-white/30 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} ezhil.tech · Ezhilarasan M. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" /> Next.js, Tailwind &amp; Firebase
        </p>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-black/25 backdrop-blur-md pt-10 pb-24 sm:pb-28 mt-6 select-none relative z-10">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand & Positioning */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="text-base font-bold text-white tracking-wider hover:text-violet-300 transition-colors">
              ezhil.tech
            </Link>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/50 border border-emerald-500/25 text-[10px] font-medium text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Open to Opportunities
            </span>
          </div>
          <p className="text-xs text-white/55 leading-relaxed max-w-sm">
            Ezhilarasan M · B.E. Computer Science &amp; Engineering (&apos;28). Building scalable Next.js platforms, Firebase &amp; PostgreSQL architectures, and edge AI systems.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://github.com/rcbezhil18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/ezhilarasan--m"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:mu8754263278@gmail.com"
              aria-label="Email Address"
              title="Email"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to Top"
              className="ml-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/65 hover:text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Navigation: Work */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-white/40">
            Engineering
          </h2>
          <ul className="space-y-2 text-xs text-white/60">
            <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
            <li><Link href="/skills" className="hover:text-white transition-colors">Skills</Link></li>
            <li><Link href="/certifications" className="hover:text-white transition-colors">Certifications</Link></li>
            <li><Link href="/education" className="hover:text-white transition-colors">Education</Link></li>
          </ul>
        </div>

        {/* Navigation: Profile */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-white/40">
            Profile
          </h2>
          <ul className="space-y-2 text-xs text-white/60">
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">Articles</Link></li>
            <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            <li><Link href="/resume" className="hover:text-white transition-colors">Resume</Link></li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-white/40">
            Contact
          </h2>
          <ul className="space-y-2 text-xs text-white/60">
            <li>
              <a
                href="mailto:mu8754263278@gmail.com"
                className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                mu8754263278@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918754263278"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                +91 87542 63278
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-white/45">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Tamil Nadu, India
            </li>
            <li className="pt-0.5">
              <Link href="/contact" className="text-violet-300 hover:text-violet-200 font-semibold transition-colors">
                Send a message →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Architecture Bar */}
      <div className="max-w-5xl mx-auto px-6 pt-6 mt-8 border-t border-white/5 text-[11px] text-white/35 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p>© {new Date().getFullYear()} ezhil.tech · Ezhilarasan M. All rights reserved.</p>
        <p>Next.js · Cloud Firestore · Cloudflare Workers</p>
      </div>
    </footer>
  );
}

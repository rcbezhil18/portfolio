"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("ezhil:open-cookie-settings"));
  };

  return (
    <footer className="w-full border-t border-white/10 bg-black/25 backdrop-blur-md pt-7 md:pt-10 pb-24 md:pb-28 mt-4 md:mt-6 select-none relative z-10 print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-6 lg:gap-8">
        {/* Brand & Positioning */}
        <div className="col-span-2 lg:col-span-5 space-y-2.5 sm:space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/avatar-ring.png"
              alt="Ezhilarasan M (Ezhil)"
              width={24}
              height={24}
              className="w-6 h-6 rounded-full object-cover shrink-0"
            />
            <Link
              href="/"
              className="text-sm sm:text-base font-bold text-white tracking-wider hover:text-violet-300 transition-colors"
            >
              ezhil.tech
            </Link>
          </div>
          <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed max-w-sm">
            Ezhilarasan M (Ezhil) · B.E. Computer Science &amp; Engineering (&apos;28). Building scalable Next.js platforms, Firebase &amp; PostgreSQL architectures, and edge AI systems.
          </p>
          <div className="flex items-center gap-2 pt-1">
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
              href="mailto:rcbezhil18@gmail.com"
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
        <div className="col-span-1 lg:col-span-2 space-y-2 sm:space-y-3">
          <h2 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white/75">
            Engineering
          </h2>
          <ul className="space-y-0.5 text-xs text-white/75">
            <li><Link href="/projects" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Projects</Link></li>
            <li><Link href="/skills" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Skills</Link></li>
            <li><Link href="/certifications" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Certifications</Link></li>
            <li><Link href="/education" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Education</Link></li>
          </ul>
        </div>

        {/* Navigation: Profile */}
        <div className="col-span-1 lg:col-span-2 space-y-2 sm:space-y-3">
          <h2 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white/75">
            Profile
          </h2>
          <ul className="space-y-0.5 text-xs text-white/75">
            <li><Link href="/about" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">About</Link></li>
            <li><Link href="/blog" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Articles</Link></li>
            <li><Link href="/gallery" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Gallery</Link></li>
            <li><Link href="/resume" className="inline-flex items-center min-h-[28px] py-1 hover:text-white transition-colors">Resume</Link></li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div className="col-span-2 lg:col-span-3 space-y-2 sm:space-y-3">
          <h2 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white/75">
            Contact &amp; Legal
          </h2>
          <ul className="space-y-1 text-xs text-white/75">
            <li>
              <a
                href="mailto:rcbezhil18@gmail.com"
                className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                rcbezhil18@gmail.com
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
            <li className="inline-flex items-center gap-2 text-white/75">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Sivakasi, Tamil Nadu, India
            </li>
            <li className="pt-0.5">
              <Link href="/contact" className="text-violet-300 hover:text-violet-200 font-semibold transition-colors">
                Send a message →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Compliance & Legal Links Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 mt-6 sm:mt-8 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-[11px] text-white/75">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
          <Link href="/privacy" className="hover:text-white transition-colors inline-flex items-center gap-1 min-h-[28px] py-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors inline-flex items-center min-h-[28px] py-1">
            Terms &amp; Conditions
          </Link>
          <Link href="/cookies" className="hover:text-white transition-colors inline-flex items-center min-h-[28px] py-1">
            Cookie Policy
          </Link>
          <Link href="/refund-policy" className="hover:text-white transition-colors inline-flex items-center min-h-[28px] py-1">
            Refund Policy
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className="hover:text-white underline underline-offset-2 transition-colors cursor-pointer inline-flex items-center min-h-[28px] py-1"
          >
            Cookie Settings
          </button>
        </div>

        <span className="text-white/75 font-mono text-[10px]">
          Last updated: 2026-12-14
        </span>
      </div>

      {/* Bottom Legal & Architecture Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3 mt-3 border-t border-white/5 text-[11px] text-white/70 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-center sm:text-left">
        <p>© {new Date().getFullYear()} ezhil.tech · Ezhilarasan M (Ezhil). All rights reserved.</p>
        <p>Next.js · Cloud Firestore · Cloudflare Workers</p>
      </div>
    </footer>
  );
}

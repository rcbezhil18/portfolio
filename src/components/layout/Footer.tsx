"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import Btn from "@/components/motion/Btn";
import { prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";
import { scrollToTop } from "@/lib/motion/scroll";

const GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Skills", href: "/skills" },
      { label: "Certificates", href: "/certifications" },
      { label: "Design", href: "/design" },
    ],
  },
  {
    title: "Profile",
    links: [
      { label: "About", href: "/about" },
      { label: "Resume", href: "/resume" },
      { label: "Education", href: "/education" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];
const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Refund Policy", href: "/refund-policy" },
];

/** The last wave: a curved edge that flattens, and links that rise. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const foot = ref.current;
    if (!foot || prefersStill()) return;
    return scrub(foot, "enter", (p) => foot.style.setProperty("--p", p.toFixed(3)));
  }, []);

  return (
    <footer ref={ref} className="site-foot on-velvet">
      <div className="foot-curve" aria-hidden="true" />
      <div className="foot-clip">
      <div className="wrap foot-in">
        <div className="foot-lead">
          <Link href="/" className="foot-brand">
            <span className="brand-face">
              <img src="/avatar.webp" alt="Ezhilarasan M (Ezhil)" width={44} height={44} loading="lazy" />
            </span>
            <span className="display d4">Ezhilarasan M</span>
          </Link>
          <p>Developer from Sivakasi, Tamil Nadu. Open to roles, internships and freelance work.</p>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://github.com/rcbezhil18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="icon-btn"
            >
              <Github />
            </a>
            <a
              href="https://linkedin.com/in/ezhilarasan--m"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="icon-btn"
            >
              <Linkedin />
            </a>
            <Btn small label="Back to top" icon={<ArrowUp aria-hidden="true" />} onClick={scrollToTop} />
          </div>
        </div>

        {GROUPS.map((group) => (
          <div key={group.title} className="foot-pages">
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="tl">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="foot-contact">
          <h2>Contact</h2>
          <ul>
            <li>
              <a href="mailto:rcbezhil18@gmail.com" className="tl">
                rcbezhil18@gmail.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/918754263278" target="_blank" rel="noopener noreferrer" className="tl">
                +91 87542 63278
              </a>
            </li>
            <li>
              <Link href="/contact" className="tl">
                Send a message
              </Link>
            </li>
          </ul>
        </div>

        <div className="foot-legal">
          <p suppressHydrationWarning>© {new Date().getFullYear()} ezhil.tech</p>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="tl">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="tl"
                onClick={() => window.dispatchEvent(new Event("ezhil:open-cookie-settings"))}
              >
                Cookie Settings
              </button>
            </li>
          </ul>
        </div>
      </div>
      </div>
    </footer>
  );
}

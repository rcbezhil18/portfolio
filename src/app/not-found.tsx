import Link from "next/link";
import { Compass, ArrowRight, Home, FolderGit2, FileText, Mail } from "lucide-react";

const QUICK_ROUTES = [
  { label: "Home", href: "/", icon: Home },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function NotFound() {
  return (
    <div className="min-h-[70dvh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 backdrop-blur-md text-center space-y-6 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/30 text-[11px] font-bold uppercase tracking-widest text-violet-300">
            <Compass className="w-3.5 h-3.5" />
            Error 404
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Page Not Found</h1>
          <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
            The route you requested does not exist on <span className="font-semibold text-white">ezhil.tech</span>.
            Jump directly to one of the main sections below.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {QUICK_ROUTES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="p-3 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/40 text-xs font-semibold text-white flex items-center justify-between transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-violet-400" />
                  {item.label}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white/45" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

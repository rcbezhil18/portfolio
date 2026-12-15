"use client";

import { useEffect, useState } from "react";
import { Award, Calendar, ExternalLink, ShieldCheck, Download, FileText, Copy } from "lucide-react";
import { getCertifications, type Certificate } from "@/lib/supabase";
import { CURATED_CERTIFICATES } from "@/data/curated-v1-seed";
import MediaFrame from "@/components/ui/MediaFrame";
import { useToast } from "@/components/ui/ToastProvider";

export default function CertificationsClient({
  initialCerts = CURATED_CERTIFICATES,
}: {
  initialCerts?: Certificate[];
}) {
  const [certs, setCerts] = useState<Certificate[]>(initialCerts);
  const { showToast } = useToast();

  const handleCopyCred = async (credId: string) => {
    try {
      await navigator.clipboard.writeText(credId);
      showToast(`Copied credential ID: ${credId}`, "success");
    } catch {
      showToast("Copy unavailable in this browser context", "error");
    }
  };

  useEffect(() => {
    let active = true;
    getCertifications().then((data) => {
      if (active) setCerts(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const isPdfUrl = (url: string) => url.toLowerCase().endsWith(".pdf");

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Verifications
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Major Certifications</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Verified proctored examinations, AI &amp; cloud credentials, and internship certificates held by Ezhilarasan M (Ezhil).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
        {certs.map((cert) => (
          <div
            key={cert.id}
            className="group flex flex-row sm:flex-col rounded-2xl border border-white/10 bg-slate-950/40 shadow-xl overflow-hidden backdrop-blur-md glass-card"
          >
            <div className="relative w-28 sm:w-full aspect-[4/3] shrink-0 bg-slate-900 border-r sm:border-r-0 sm:border-b border-white/5 overflow-hidden flex items-center justify-center">
              {cert.previewUrl && !isPdfUrl(cert.previewUrl) ? (
                <MediaFrame
                  src={cert.previewUrl}
                  alt={`${cert.title} — ${cert.issuer}`}
                  containerClassName="w-full h-full flex items-center justify-center"
                  className="object-contain p-1 sm:p-0 sm:object-cover sm:object-top w-full h-full group-hover:scale-105 transition-transform duration-300"
                  fallbackText={cert.issuer}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-3 sm:p-6 text-center bg-gradient-to-br from-violet-950/60 via-slate-950 to-cyan-950/50 space-y-1.5 sm:space-y-2">
                  <FileText className="w-6 h-6 sm:w-9 sm:h-9 text-violet-400" />
                  <span className="text-[10px] sm:text-xs font-bold text-white/80 line-clamp-2">
                    {cert.issuer}
                  </span>
                  {cert.scoreOrLevel && (
                    <span className="hidden sm:inline-block text-[10px] font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-700/30 px-2.5 py-0.5 rounded-full">
                      {cert.scoreOrLevel}
                    </span>
                  )}
                </div>
              )}
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent pointer-events-none" />
              <span className="hidden sm:flex absolute top-3 left-3 p-1.5 rounded-full bg-slate-950/80 border border-white/10 text-violet-400">
                <Award className="w-4 h-4" />
              </span>
            </div>

            <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-4 min-w-0">
              <div className="space-y-1.5 sm:space-y-2">
                <h2 className="text-xs sm:text-base font-bold text-white leading-snug group-hover:text-violet-300 transition-colors line-clamp-2">
                  {cert.title}
                </h2>
                <div className="space-y-0.5 sm:space-y-1 text-[11px] sm:text-xs text-white/55 font-light">
                  <p className="flex items-center gap-1.5 truncate">
                    <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">
                      <span className="hidden sm:inline">Issuer: </span>
                      <strong className="text-white/75 font-semibold">{cert.issuer}</strong>
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5 text-[10px] sm:text-xs">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    {cert.date}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-2 sm:pt-3.5 space-y-2 sm:space-y-3">
                <button
                  type="button"
                  onClick={() => void handleCopyCred(cert.credentialId)}
                  title="Copy Credential ID"
                  className="hidden sm:flex w-full items-center justify-between text-[10px] bg-white/5 hover:bg-white/10 border border-white/5 px-2.5 py-1 rounded transition-colors cursor-pointer"
                >
                  <span className="text-white/75">Credential ID:</span>
                  <span className="inline-flex items-center gap-1.5 min-w-0 ml-2">
                    <code className="text-violet-300 font-mono font-medium truncate">
                      {cert.credentialId}
                    </code>
                    <Copy className="w-3 h-3 text-white/75 shrink-0" />
                  </span>
                </button>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href={cert.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-1.5 sm:py-2 px-2 rounded-lg sm:rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] sm:text-[11px] font-semibold text-white/75 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3 shrink-0" />
                    View / PDF
                  </a>
                  {(cert.verifyUrl || cert.downloadUrl) && (
                    <a
                      href={cert.verifyUrl || cert.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 sm:p-2 rounded-lg sm:rounded bg-violet-600/20 hover:bg-violet-600/35 border border-violet-500/25 text-violet-400 hover:text-violet-300 transition-colors cursor-pointer shrink-0"
                      title="Open Credential"
                      aria-label={`Verify ${cert.title}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

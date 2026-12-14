"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, ShieldCheck, Download, FileText } from "lucide-react";
import { getCertifications, type Certificate } from "@/lib/supabase";

export default function Certifications() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCertifications().then((data) => {
      setCerts(data);
      setLoading(false);
    });
  }, []);

  const isPdfUrl = (url: string) => url.toLowerCase().endsWith(".pdf");

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Verifications
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Major Certifications
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          Verified proctored examinations, AI &amp; cloud credentials, and internship certificates.
        </p>
      </div>

      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Loading credentials...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col rounded-2xl border border-white/10 bg-slate-950/40 shadow-xl overflow-hidden backdrop-blur-md glass-card"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-900 border-b border-white/5 overflow-hidden">
                {cert.previewUrl && !isPdfUrl(cert.previewUrl) ? (
                  <img
                    src={cert.previewUrl}
                    alt={cert.title}
                    className="object-cover object-top w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-violet-950/60 via-slate-950 to-cyan-950/50 space-y-2">
                    <FileText className="w-9 h-9 text-violet-400" />
                    <span className="text-xs font-bold text-white/80 line-clamp-2">{cert.issuer}</span>
                    {cert.scoreOrLevel && (
                      <span className="text-[10px] font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-700/30 px-2.5 py-0.5 rounded-full">
                        {cert.scoreOrLevel}
                      </span>
                    )}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent pointer-events-none" />
                <span className="absolute top-3 left-3 p-1.5 rounded-full bg-slate-950/80 border border-white/10 text-violet-400">
                  <Award className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white leading-snug group-hover:text-violet-300 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="space-y-1 text-xs text-white/50 font-light">
                    <p className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      Issuer: <strong className="text-white/70 font-semibold">{cert.issuer}</strong>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      Completed: {cert.date}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3.5 space-y-3">
                  <div className="flex items-center justify-between text-[10px] bg-white/5 border border-white/5 px-2.5 py-1 rounded">
                    <span className="text-white/40">Credential ID:</span>
                    <code className="text-violet-300 font-mono font-medium truncate ml-2">
                      {cert.credentialId}
                    </code>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={cert.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-semibold text-white/70 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      View / Download
                    </a>
                    {(cert.verifyUrl || cert.downloadUrl) && (
                      <a
                        href={cert.verifyUrl || cert.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded bg-violet-600/20 hover:bg-violet-600/35 border border-violet-500/25 text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
                        title="Open Credential"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, Shield, CheckCircle2, AlertCircle, MessageSquare, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { saveEnquiry } from "@/lib/supabase";
import { polishContactNotes } from "@/lib/ai-client";
import confetti from "canvas-confetti";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState("email");

  const [num1, setNum1] = useState(4);
  const [num2, setNum2] = useState(5);
  const [userAnswer, setUserAnswer] = useState("");
  const [spamError, setSpamError] = useState(false);

  const [isPending, setIsPending] = useState(false);
  const [polishingAi, setPolishingAi] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    success: boolean;
    text: string;
    whatsappUrl?: string;
  } | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handlePolishScope = async () => {
    const sourceText = (message || subject).trim();
    if (sourceText.length < 5) {
      setStatusMsg({
        success: false,
        text: "Type a brief idea in Message or Subject first, then click Polish Scope.",
      });
      return;
    }
    setPolishingAi(true);
    try {
      const res = await polishContactNotes(sourceText);
      if (!subject.trim()) setSubject(res.suggestedSubject);
      setMessage(res.polishedMessage);
    } finally {
      setPolishingAi(false);
    }
  };

  const regenerateCaptcha = () => {
    setNum1(Math.floor(Math.random() * 9) + 1);
    setNum2(Math.floor(Math.random() * 9) + 1);
    setUserAnswer("");
  };

  useEffect(() => {
    const id = window.setTimeout(() => {
      setNum1(Math.floor(Math.random() * 9) + 1);
      setNum2(Math.floor(Math.random() * 9) + 1);
      setUserAnswer("");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMsg(null);

    if (parseInt(userAnswer, 10) !== num1 + num2) {
      setSpamError(true);
      return;
    }
    setSpamError(false);
    setIsPending(true);

    try {
      const res = await saveEnquiry({ name, email, subject, phone, message, method });
      if (!res.ok) {
        setStatusMsg({ success: false, text: res.message });
        return;
      }

      setStatusMsg({
        success: true,
        text: res.message,
        whatsappUrl: res.whatsappUrl,
      });
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
      regenerateCaptcha();
      setShowToast(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      setTimeout(() => setShowToast(false), 6000);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12 select-none">
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          Get In Touch
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Contact Me
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          Submit an enquiry below. Records persist directly in Cloud Firestore with instant WhatsApp and email handoff on{" "}
          <span className="text-violet-300 font-medium">ezhil.tech</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 space-y-6 rounded-3xl border border-white/10 bg-slate-950/40 p-6 sm:p-8 shadow-xl backdrop-blur-md"
        >
          <h2 className="text-xl font-bold border-b border-white/5 pb-3">Contact Details</h2>
          <div className="space-y-6 pt-2">
            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">Email Address</h4>
                <p className="text-xs text-white/60 font-light mt-1">mu8754263278@gmail.com</p>
                <p className="text-[10px] text-violet-400 mt-0.5">Checked Daily</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">WhatsApp &amp; Phone</h4>
                <a
                  href="https://wa.me/918754263278"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/70 hover:text-cyan-300 font-light mt-1 block"
                >
                  +91 87542 63278
                </a>
                <p className="text-[10px] text-cyan-400 mt-0.5">WhatsApp Preferred</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">Location</h4>
                <p className="text-xs text-white/60 font-light mt-1">Tamil Nadu, India</p>
                <p className="text-[10px] text-emerald-400 mt-0.5">Open to Remote / Relocation</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="md:col-span-3 rounded-3xl border border-white/10 bg-slate-950/40 p-6 sm:p-8 shadow-xl backdrop-blur-md"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-white/70">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-white/70">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="johndoe@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-white/70">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project Collaboration, Internship..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-xs font-semibold text-white/70">Phone Number (Optional)</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-white/70">Message *</label>
                <button
                  type="button"
                  onClick={handlePolishScope}
                  disabled={polishingAi}
                  className="text-[11px] font-medium text-violet-300 hover:text-violet-200 inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  {polishingAi ? "Polishing..." : "Polish Scope with AI"}
                </button>
              </div>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your details, scope of work, timeline..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 p-4 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70">Preferred Contact Method</label>
              <div className="flex flex-wrap gap-4 pt-1">
                {["email", "whatsapp", "phone"].map((m) => (
                  <label key={m} className="flex items-center gap-2 text-xs text-white/60 cursor-pointer capitalize hover:text-white">
                    <input
                      type="radio"
                      name="method"
                      value={m}
                      checked={method === m}
                      onChange={() => setMethod(m)}
                      className="accent-violet-500"
                    />
                    {m}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs text-white/50">
                  Verify you are human: <strong className="text-white">{num1} + {num2} = ?</strong>
                </span>
                <input
                  type="text"
                  required
                  placeholder="Ans"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="w-14 rounded-lg border border-white/10 bg-slate-900/60 px-2 py-1 text-center text-xs text-white outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="px-6 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-violet-500/25 shrink-0"
              >
                {isPending ? "Submitting..." : "Send Message"}
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {spamError && (
              <p role="alert" className="text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Incorrect arithmetic answer. Please verify and submit again.
              </p>
            )}
            {statusMsg && !statusMsg.success && (
              <p role="alert" className="text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {statusMsg.text}
              </p>
            )}
            {statusMsg?.success && (
              <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-950/40 space-y-2.5 text-xs">
                <p className="text-emerald-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {statusMsg.text}
                </p>
                {statusMsg.whatsappUrl && (
                  <a
                    href={statusMsg.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Send instantly on WhatsApp
                  </a>
                )}
              </div>
            )}
          </form>
        </motion.div>
      </div>

      <AnimatePresence>
        {showToast && statusMsg?.success && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/90 text-sm text-emerald-300 flex items-center gap-2.5 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{statusMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

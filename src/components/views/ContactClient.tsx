"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Shield,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  Copy,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { saveEnquiry } from "@/lib/supabase";
import { polishContactNotes } from "@/lib/ai-client";
import { captureUtmFromUrl, getStoredUtm } from "@/lib/utm";
import { ContactPayloadSchema } from "@/lib/validation";
import { useToast } from "@/components/ui/ToastProvider";
import confetti from "canvas-confetti";

type FieldErrors = Partial<
  Record<"name" | "email" | "subject" | "phone" | "message" | "captcha" | "dpdpConsent", string>
>;

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState("email");
  const [dpdpConsent, setDpdpConsent] = useState(false);

  const [num1, setNum1] = useState(4);
  const [num2, setNum2] = useState(5);
  const [userAnswer, setUserAnswer] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [isPending, setIsPending] = useState(false);
  const [polishingAi, setPolishingAi] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    success: boolean;
    text: string;
    whatsappUrl?: string;
  } | null>(null);
  const [showToast, setShowToast] = useState(false);
  const { showToast: notifyToast } = useToast();

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      notifyToast(`Copied ${label}: ${value}`, "success");
    } catch {
      notifyToast(`Could not copy ${label}`, "error");
    }
  };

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
    } catch (err) {
      setStatusMsg({
        success: false,
        text: err instanceof Error ? err.message : "Could not polish notes right now.",
      });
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
    captureUtmFromUrl();
    const id = window.setTimeout(() => {
      setNum1(Math.floor(Math.random() * 9) + 1);
      setNum2(Math.floor(Math.random() * 9) + 1);
      setUserAnswer("");
      const intent = new URLSearchParams(window.location.search).get("intent");
      if (intent === "hire") {
        setSubject((prev) => prev || "Hiring / Internship Inquiry");
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMsg(null);
    const nextErrors: FieldErrors = {};

    const utm = getStoredUtm();
    const parsed = ContactPayloadSchema.safeParse({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      phone: phone.trim(),
      message: message.trim(),
      method: method === "whatsapp" || method === "phone" ? method : "email",
      dpdpConsent,
      ...utm,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "");
        if (
          key === "name" ||
          key === "email" ||
          key === "subject" ||
          key === "phone" ||
          key === "message" ||
          key === "dpdpConsent"
        ) {
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
      }
    }

    if (parseInt(userAnswer, 10) !== num1 + num2) {
      nextErrors.captcha = "Incorrect arithmetic answer. Please verify and try again.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatusMsg({
        success: false,
        text: Object.values(nextErrors)[0] || "Please fix the highlighted fields.",
      });
      return;
    }

    setFieldErrors({});
    setIsPending(true);

    try {
      const res = await saveEnquiry({
        name,
        email,
        subject,
        phone,
        message,
        method,
        dpdpConsent: true,
        ...utm,
      });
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
      setDpdpConsent(false);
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
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12 select-none">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          Get In Touch
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Contact Ezhilarasan M</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Submit a hiring, internship, or freelance engineering inquiry on{" "}
          <span className="text-violet-300 font-medium">ezhil.tech</span>. Protected by explicit DPDP consent and direct WhatsApp/email handoff.
        </p>
      </div>

      <div className="md:hidden grid grid-cols-2 gap-2.5">
        <a
          href="https://wa.me/918754263278"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-3 rounded-xl bg-emerald-600/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          WhatsApp Direct
        </a>
        <a
          href="mailto:rcbezhil18@gmail.com"
          className="py-2.5 px-3 rounded-xl bg-violet-600/15 border border-violet-500/30 text-violet-300 text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          Email Direct
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-8 items-start">
        <div className="order-2 md:order-1 md:col-span-2 space-y-4 sm:space-y-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 p-4 sm:p-8 shadow-xl backdrop-blur-md">
          <h2 className="text-base sm:text-xl font-bold border-b border-white/5 pb-2.5 sm:pb-3">
            Contact Details
          </h2>
          <div className="space-y-4 sm:space-y-6 pt-1 sm:pt-2">
            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
                <Mail className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-white">Email Address</h3>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href="mailto:rcbezhil18@gmail.com"
                    className="text-xs text-white/70 hover:text-violet-300 font-light transition-colors truncate"
                  >
                    rcbezhil18@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyText("rcbezhil18@gmail.com", "email")}
                    aria-label="Copy email address"
                    title="Copy email"
                    className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-violet-400 mt-0.5">Checked Daily</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400">
                <Phone className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-white">WhatsApp &amp; Phone</h3>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href="https://wa.me/918754263278"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/70 hover:text-cyan-300 font-light"
                  >
                    +91 87542 63278
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyText("+918754263278", "phone")}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-cyan-400 mt-0.5">WhatsApp Preferred</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="p-3 h-fit rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Location</h3>
                <p className="text-xs text-white/60 font-light mt-1">
                  Sivakasi / Rajapalayam, Tamil Nadu, India
                </p>
                <p className="text-[10px] text-emerald-400 mt-0.5">Open to Remote / Relocation</p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-3 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 p-4 sm:p-8 shadow-xl backdrop-blur-md">
          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-white/75">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3.5 sm:px-4 py-2.5 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
                />
                {fieldErrors.name && (
                  <p id="name-error" role="alert" className="text-[11px] text-red-400">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-white/75">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3.5 sm:px-4 py-2.5 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
                />
                {fieldErrors.email && (
                  <p id="email-error" role="alert" className="text-[11px] text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-white/75">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: undefined }));
                  }}
                  placeholder="Project Collaboration, Internship..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3.5 sm:px-4 py-2.5 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
                />
                {fieldErrors.subject && (
                  <p id="subject-error" role="alert" className="text-[11px] text-red-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-xs font-semibold text-white/75">
                  Phone Number (Optional)
                </label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3.5 sm:px-4 py-2.5 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
                />
                {fieldErrors.phone && (
                  <p id="phone-error" role="alert" className="text-[11px] text-red-400">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-white/75">
                  Message *
                </label>
                <button
                  type="button"
                  onClick={handlePolishScope}
                  disabled={polishingAi}
                  aria-busy={polishingAi}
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
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "message-error" : undefined}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                }}
                placeholder="Write your details, scope of work, timeline..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 p-3.5 sm:p-4 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors resize-none"
              />
              {fieldErrors.message && (
                <p id="message-error" role="alert" className="text-[11px] text-red-400">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-white/75 block">
                Preferred Contact Method
              </span>
              <div className="flex flex-wrap gap-4 pt-1">
                {["email", "whatsapp", "phone"].map((m) => (
                  <label
                    key={m}
                    className="flex items-center gap-2 text-xs text-white/70 cursor-pointer capitalize hover:text-white"
                  >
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

            {/* Unchecked-by-default India DPDP Act 2023 Consent Checkbox */}
            <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.02] p-3">
              <label className="flex items-start gap-2.5 text-[11px] sm:text-xs text-white/70 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  id="dpdp-consent"
                  name="dpdpConsent"
                  checked={dpdpConsent}
                  aria-invalid={Boolean(fieldErrors.dpdpConsent)}
                  aria-describedby={fieldErrors.dpdpConsent ? "dpdp-error" : undefined}
                  onChange={(e) => {
                    setDpdpConsent(e.target.checked);
                    if (fieldErrors.dpdpConsent) {
                      setFieldErrors((p) => ({ ...p, dpdpConsent: undefined }));
                    }
                  }}
                  className="mt-0.5 accent-violet-500 shrink-0"
                />
                <span>
                  I consent to Ezhilarasan M processing my contact details strictly to respond to this inquiry, in accordance with the{" "}
                  <Link href="/privacy" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
                    Privacy Policy (India DPDP Act)
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
                    Terms &amp; Conditions
                  </Link>
                  .
                </span>
              </label>
              {fieldErrors.dpdpConsent && (
                <p id="dpdp-error" role="alert" className="text-[11px] text-red-400 pl-6">
                  {fieldErrors.dpdpConsent}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                  <label htmlFor="human-check" className="text-xs text-white/60">
                    Verify you are human: <strong className="text-white">{num1} + {num2} = ?</strong>
                  </label>
                  <input
                    id="human-check"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.captcha)}
                    aria-describedby={fieldErrors.captcha ? "captcha-error" : undefined}
                    placeholder="Ans"
                    value={userAnswer}
                    onChange={(e) => {
                      setUserAnswer(e.target.value);
                      if (fieldErrors.captcha) setFieldErrors((p) => ({ ...p, captcha: undefined }));
                    }}
                    className="w-14 rounded-lg border border-white/10 bg-slate-900/60 px-2 py-1 text-center text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
                {fieldErrors.captcha && (
                  <p id="captcha-error" role="alert" className="text-[11px] text-red-400">
                    {fieldErrors.captcha}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isPending}
                aria-busy={isPending}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-violet-500/25 shrink-0"
              >
                {isPending ? "Submitting..." : "Send Message"}
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {statusMsg && !statusMsg.success && (
              <p role="alert" className="text-xs text-red-400 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{statusMsg.text}</span>
              </p>
            )}
            {statusMsg?.success && (
              <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-950/40 space-y-2.5 text-xs">
                <p className="text-emerald-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {statusMsg.text}
                </p>
                {statusMsg.whatsappUrl && (
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={statusMsg.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Send instantly on WhatsApp
                    </a>
                    <a
                      href={`mailto:rcbezhil18@gmail.com?subject=${encodeURIComponent("[ezhil.tech] Portfolio Enquiry")}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email Directly
                    </a>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </div>

      <AnimatePresence>
        {showToast && statusMsg?.success && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] sm:w-auto max-w-md z-50 px-4 sm:px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/95 text-xs sm:text-sm text-emerald-300 flex items-center gap-2.5 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{statusMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

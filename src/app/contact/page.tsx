"use client";

import { useActionState, useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, Shield, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { submitContactForm, ContactFormState } from "@/app/actions";
import confetti from "canvas-confetti";

export default function Contact() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    null as ContactFormState | null
  );

  // Spam prevention challenge
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [spamError, setSpamError] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Generate simple arithmetic math challenge to prevent bot requests
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNum1(Math.floor(Math.random() * 9) + 1);
    setNum2(Math.floor(Math.random() * 9) + 1);
  }, [state]);

  useEffect(() => {
    if (state?.success) {
      // Trigger success visuals
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowToast(true);
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const correctAnswer = num1 + num2;
    if (parseInt(userAnswer) !== correctAnswer) {
      e.preventDefault();
      setSpamError(true);
      return;
    }
    setSpamError(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12 select-none">
      {/* Header */}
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
          Submit an enquiry below. Doing so triggers an automated database backup, owner email dispatch, and instant WhatsApp notification.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        {/* Contact info (Span 2) */}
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
                <h4 className="text-sm font-bold text-white">WhatsApp & Phone</h4>
                <p className="text-xs text-white/60 font-light mt-1">+91 87542 63278</p>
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

        {/* Contact Form (Span 3) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-3 rounded-3xl border border-white/10 bg-slate-950/40 p-6 sm:p-8 shadow-xl backdrop-blur-md"
        >
          <form action={formAction} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-white/70">Name *</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-white/70">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="johndoe@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-white/70">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  required
                  placeholder="Project Collaboration, Job Opportunity..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-xs font-semibold text-white/70">Phone Number (Optional)</label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-semibold text-white/70">Message *</label>
              <textarea
                name="message"
                id="message"
                required
                rows={4}
                placeholder="Write your details, scope of work, timeline..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 p-4 text-xs text-white placeholder-white/20 outline-none focus:border-violet-500 transition-colors resize-none"
              />
            </div>

            {/* Preferred Contact Method */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70">Preferred Contact Method</label>
              <div className="flex flex-wrap gap-4 pt-1">
                {["email", "whatsapp", "phone"].map((method) => (
                  <label key={method} className="flex items-center gap-2 text-xs text-white/60 cursor-pointer capitalize hover:text-white">
                    <input
                      type="radio"
                      name="method"
                      value={method}
                      defaultChecked={method === "email"}
                      className="accent-violet-500"
                    />
                    {method}
                  </label>
                ))}
              </div>
            </div>

            {/* Spam Prevention verification */}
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending}
                className="px-6 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-102 active:scale-98 cursor-pointer shadow-lg shadow-violet-500/25 shrink-0"
              >
                {isPending ? "Submitting..." : "Send Message"}
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Error notifications */}
            {spamError && (
              <p className="text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Incorrect arithmetic answer. Please verify and submit again.
              </p>
            )}
            {state && !state.success && (
              <p className="text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {state.message}
              </p>
            )}
          </form>
        </motion.div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showToast && state?.success && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/90 text-sm text-emerald-300 flex items-center gap-2.5 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{state.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

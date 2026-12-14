"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles, Send } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import confetti from "canvas-confetti";

const titles = [
  "Computer Science Engineering Student",
  "Full Stack Developer",
  "Software Engineer",
  "Problem Solver"
];

export default function Home() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriting loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[titleIdx];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === fullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === "") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIdx]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#8b5cf6", "#06b6d4", "#ec4899"]
    });
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 overflow-hidden pt-12 pb-24 sm:pb-28">
      {/* Aurora Floating Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-violet-600/10 blur-[100px] animate-aurora pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-cyan-600/10 blur-[120px] animate-aurora pointer-events-none" style={{ animationDelay: "-5s" }} />

      <div className="max-w-4xl w-full text-center z-10 space-y-8 select-none">
        {/* Intro Chip */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-violet-400 font-medium tracking-wide uppercase shadow-inner"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "3s" }} />
          Available for Internships & Projects
        </motion.div>

        {/* Hero Headings */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              Ezhilarasan M
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="h-10 text-lg sm:text-2xl md:text-3xl text-white/70 font-medium flex items-center justify-center gap-1.5"
          >
            <span>A</span>
            <span className="text-violet-400 border-r-2 border-violet-500/80 pr-1 animate-pulse">
              {currentText}
            </span>
          </motion.div>
        </div>

        {/* Short Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl mx-auto text-sm sm:text-base text-white/50 leading-relaxed font-light"
        >
          Engineering robust full-stack applications with high aesthetic precision. Focused on building responsive, highly functional user experiences backed by optimized database solutions.
        </motion.p>

        {/* Interactive Avatar Frame */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
          onClick={triggerConfetti}
          className="relative w-36 h-36 mx-auto cursor-pointer group"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 blur-md opacity-70 group-hover:opacity-100 group-hover:blur-lg transition-all duration-300" />
          <div className="absolute inset-1 rounded-full bg-slate-950 flex items-center justify-center border border-white/10 z-10 overflow-hidden">
            <img
              src="/photo.jpg"
              alt="Ezhilarasan M"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </motion.div>

        {/* Buttons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <Link
            href="/projects"
            className="group px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer shadow-xl shadow-white/5 hover:scale-105 active:scale-95"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-semibold text-white transition-all flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
          >
            Hire Me
            <Send className="w-4 h-4 text-violet-400" />
          </Link>
          <Link
            href="/resume"
            className="px-6 py-3 rounded-full bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/20 font-semibold text-violet-300 transition-all flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
          >
            Download Resume
            <Download className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Socials Connection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-5 pt-8 text-white/40"
        >
          <a
            href="https://github.com/rcbezhil18"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors cursor-pointer"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/ezhilarasan--m"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors cursor-pointer"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-10 z-10 flex flex-col items-center gap-1.5 text-white/30 text-[10px] uppercase tracking-widest select-none"
      >
        <span>Scroll Down</span>
        <div className="w-4 h-7 rounded-full border border-white/20 p-1 flex justify-center">
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 h-1.5 rounded-full bg-violet-400"
          />
        </div>
      </motion.div>
    </div>
  );
}

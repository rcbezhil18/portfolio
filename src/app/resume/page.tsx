"use client";

import { motion } from "framer-motion";
import { Download, Printer, Briefcase, Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8 print:p-0 print:my-0 select-none">
      {/* Action Header (Hidden during printing) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 print:hidden">
        <div className="space-y-1">
          <h1 className="text-3xl font-black">Curriculum Vitae</h1>
          <p className="text-sm text-white/50 font-light">
            Download or print my professional engineering resume.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Resume
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-violet-500/20 animate-pulse-glow"
          >
            <Download className="w-3.5 h-3.5" />
            Download ATS Resume
          </button>
        </div>
      </div>

      {/* Structured Resume Canvas Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 sm:p-12 rounded-3xl border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md space-y-8 print:border-none print:bg-transparent print:p-0 print:shadow-none print:text-black"
        id="resume-content"
      >
        {/* Contact Info Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-white/10 pb-6 print:border-slate-300">
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight text-white print:text-black">
              Ezhilarasan M
            </h2>
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest print:text-violet-700">
              Computer Science Engineering Student
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-white/60 font-light print:text-slate-700">
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              mu8754263278@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              +91 87542 63278
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              Tamil Nadu, India
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              linkedin.com/in/ezhilarasan--m
            </p>
          </div>
        </div>

        {/* Section: Career Objective */}
        <div className="space-y-2.5">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Career Objective
          </h3>
          <p className="text-xs text-white/70 leading-relaxed font-light print:text-slate-800">
            Motivated Computer Science Engineering student with strong interest in networking, cybersecurity, software development, database systems, and emerging technologies. Eager to apply academic knowledge and project experience in real-world applications. Committed to continuous learning, teamwork, and building efficient, scalable solutions.
          </p>
        </div>

        {/* Section: Core Skills */}
        <div className="space-y-2.5">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Technical Skillset
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-white/70 font-light print:text-slate-800">
            <p>
              <strong className="text-white font-medium print:text-black">Languages:</strong> Java, SQL, HTML/CSS, Basic C/C++, Basic Python
            </p>
            <p>
              <strong className="text-white font-medium print:text-black">Networking & Security:</strong> Computer Networks, Network Protocols, Cybersecurity Fundamentals, DBMS, Normalization, ER Diagrams, SQL Queries
            </p>
            <p>
              <strong className="text-white font-medium print:text-black">Tools & Platforms:</strong> Git, GitHub, VS Code, Google Colab
            </p>
            <p>
              <strong className="text-white font-medium print:text-black">Concepts:</strong> Web Development, Database Design, Data Structures, Algorithms, Operating Systems, Computer Networks
            </p>
          </div>
        </div>

        {/* Section: Experience & Achievements */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Key Academic Projects
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-white print:text-black">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-violet-400 print:text-violet-700" />
                  Exam Seating Allocation System
                </span>
                <span>2025</span>
              </div>
              <p className="text-[11px] text-white/50 print:text-slate-500 font-light mt-0.5">
                React, Node.js, MySQL, Backtracking algorithm
              </p>
              <ul className="list-disc list-inside text-xs text-white/60 print:text-slate-800 font-light mt-1.5 space-y-1">
                <li>Automated exam seat allocation based on student data and room capacity.</li>
                <li>Reduced manual scheduling effort and ensured conflict-free seating layouts.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-white print:text-black">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-violet-400 print:text-violet-700" />
                  Certificate Generator
                </span>
                <span>2025</span>
              </div>
              <p className="text-[11px] text-white/50 print:text-slate-500 font-light mt-0.5">
                React, Canvas API, Resend, PDF processing
              </p>
              <ul className="list-disc list-inside text-xs text-white/60 print:text-slate-800 font-light mt-1.5 space-y-1">
                <li>Generated personalized certificates using templates.</li>
                <li>Automated PDF creation with user input dataset batches.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-white print:text-black">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-violet-400 print:text-violet-700" />
                  Client Management & Inventory System (DBMS)
                </span>
                <span>2024</span>
              </div>
              <p className="text-[11px] text-white/50 print:text-slate-500 font-light mt-0.5">
                Next.js, SQL Database, Clerk Auth, CRUD
              </p>
              <ul className="list-disc list-inside text-xs text-white/60 print:text-slate-800 font-light mt-1.5 space-y-1">
                <li>Managed client records and store inventory transactions using structured SQL.</li>
                <li>Implemented clean CRUD operations with optimized database constraints.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-white print:text-black">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-violet-400 print:text-violet-700" />
                  Heart Disease Predictor (AI/ML)
                </span>
                <span>2025</span>
              </div>
              <p className="text-[11px] text-white/50 print:text-slate-500 font-light mt-0.5">
                Python, Flask, Scikit-Learn Random Forest Classifier
              </p>
              <ul className="list-disc list-inside text-xs text-white/60 print:text-slate-800 font-light mt-1.5 space-y-1">
                <li>Built machine learning classification model to predict cardiovascular disease risk factors.</li>
                <li>Trained model on clinical diagnostic healthcare dataset parameters.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section: Education */}
        <div className="space-y-3">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Education Profile
          </h3>
          <div className="flex justify-between items-start text-xs text-white print:text-black">
            <div>
              <strong className="font-semibold">Bachelor of Engineering in Computer Science and Engineering</strong>
              <p className="text-[11px] text-white/55 print:text-slate-500 font-light">
                Ramco Institute of Technology Rajapalayam Viduthunagar (RIT RJPM), Tamil Nadu, India
              </p>
            </div>
            <div className="text-right">
              <span>Aug. 2024 - Present</span>
              <p className="text-[11px] text-violet-300 print:text-violet-700 font-semibold mt-0.5">
                75% (2nd Year)
              </p>
            </div>
          </div>

          <div className="flex justify-between items-start text-xs text-white print:text-black pt-2">
            <div>
              <strong className="font-semibold">Higher Secondary School Certificate (12th Grade)</strong>
              <p className="text-[11px] text-white/55 print:text-slate-500 font-light">
                Tamil Nadu State Board
              </p>
            </div>
            <div className="text-right">
              <span>May 2023</span>
              <p className="text-[11px] text-violet-300 print:text-violet-700 font-semibold mt-0.5">
                84.5%
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

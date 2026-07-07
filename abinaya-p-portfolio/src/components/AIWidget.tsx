import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Terminal, ShieldCheck, Sparkles, RefreshCw, BarChart2, Star, Zap } from "lucide-react";
import Heading from "./Heading";

interface MatchResult {
  role: string;
  score: number;
  reason: string;
  highlights: string[];
  recommendedProject: string;
}

export default function AIWidget() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState<MatchResult | null>(null);

  const roles = [
    { id: "cloud", name: "Cloud / DevOps Engineer", icon: Cpu },
    { id: "frontend", name: "Frontend React Developer", icon: Zap },
    { id: "java", name: "Backend Java Automator", icon: Terminal },
    { id: "fullstack", name: "Full-Stack IT Specialist", icon: Star }
  ];

  const matchData: Record<string, MatchResult> = {
    cloud: {
      role: "Cloud / DevOps Engineer",
      score: 94,
      reason: "Abinaya has core cloud computing credentials and real-world deployment experience. Her serverless project shows strong familiarity with microservices and AWS API Gateway integrations.",
      highlights: [
        "Cloud Computing Intern at Cognifyz IT Solutions",
        "NPTEL Cloud Computing Certification",
        "Deployed Serverless Feedback App using AWS Lambda, DynamoDB, API Gateway"
      ],
      recommendedProject: "Serverless Feedback Collection System"
    },
    frontend: {
      role: "Frontend React Developer",
      score: 91,
      reason: "Equipped with professional web design experience, Abinaya excels in drafting clean responsive structures using modern web standards, making her a formidable front-end engineer.",
      highlights: [
        "Web Development Intern at Profenna Infotech",
        "Expertise in modern responsive HTML, CSS, and modern JavaScript architectures",
        "Created real-time responsive form integration with backend API end points"
      ],
      recommendedProject: "Serverless Feedback System Frontend Client"
    },
    java: {
      role: "Backend Java Automator",
      score: 95,
      reason: "A core Java enthusiast with specialized file system manipulation knowledge. Her automatic file organizer demonstrates strong OOP logic, clean IO stream handling, and optimization skills.",
      highlights: [
        "Author of the Automatic File Organizer with multi-format directory sorting",
        "Advanced paper presentation on 'Gas Leakage Detection System' at CIT",
        "Successfully organized the college 'Jumbled Code' coding event"
      ],
      recommendedProject: "Automatic File Organizer using Java"
    },
    fullstack: {
      role: "Full-Stack IT Specialist",
      score: 93,
      reason: "Possesses a versatile skillset spanning databases (SQL/DynamoDB), backend processing structures (Java/Lambda), and clean presentation states (Vite/Tailwind), forming a holistic full-stack profile.",
      highlights: [
        "B.Tech in Information Technology with stellar 8.3 CGPA",
        "Experienced in SQL (relational) & DynamoDB (NoSQL) database design",
        "Adaptable fast-learner with professional communication and teamwork skills"
      ],
      recommendedProject: "Serverless Web System with DynamoDB Storage"
    }
  };

  const handleScan = (roleId: string) => {
    setSelectedRole(roleId);
    setScanning(true);
    setScanProgress(0);
    setResult(null);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          setResult(matchData[roleId]);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <section id="ai-assistant" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Heading className="mx-auto text-center">AI Candidate Matcher</Heading>
          <p className="font-sans text-slate-300 text-sm sm:text-base mt-2">
            Select an engineering role to trigger an instant neural assessment of Abinaya P's resume, credentials, and codebases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-stretch">
          {/* Left panel: Role buttons selector */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-1 px-1">
              Select Position Title
            </span>
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => handleScan(role.id)}
                  disabled={scanning}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl border font-sans font-bold text-sm text-left transition-all group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSelected
                      ? "bg-gradient-to-r from-orange-500/20 to-teal-500/20 border-orange-500 text-white shadow-lg shadow-orange-500/10"
                      : "bg-slate-900/40 border-white/5 text-slate-300 hover:text-white hover:border-orange-500/30"
                  }`}
                >
                  <div className={`p-2 rounded-lg border transition-colors ${
                    isSelected ? "bg-orange-500/20 border-orange-400 text-orange-400" : "bg-slate-950 border-white/10 text-slate-400 group-hover:text-orange-400"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span>{role.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right panel: Scanning or Result Display */}
          <div className="lg:col-span-8 bg-slate-900/20 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md flex flex-col justify-center min-h-[400px] shadow-[0_0_50px_rgba(45,212,191,0.01)] relative">
            <AnimatePresence mode="wait">
              {/* State 1: Awaiting role selection */}
              {!selectedRole && !scanning && (
                <motion.div
                  key="awaiting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-white/10 flex items-center justify-center text-orange-400 mb-6 shadow-md shadow-orange-500/5">
                    <Sparkles className="w-8 h-8 animate-pulse" />
                  </div>
                  <h4 className="font-sans font-bold text-lg text-white">
                    Ready for Candidate Scan
                  </h4>
                  <p className="font-sans text-xs text-slate-400 max-w-sm mt-2">
                    Click any role on the left to activate the automated intelligence indexing system and check Abinaya's fit.
                  </p>
                </motion.div>
              )}

              {/* State 2: Active Neural Scan Animation */}
              {scanning && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12 w-full"
                >
                  <div className="relative w-20 h-20 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-orange-500/10" />
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-t-orange-500 border-r-teal-400"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    />
                    <div className="absolute inset-2 bg-slate-950 rounded-full flex items-center justify-center text-orange-400 font-mono text-sm font-bold">
                      {scanProgress}%
                    </div>
                  </div>

                  <h4 className="font-sans font-bold text-lg text-white mb-2 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-teal-400 animate-pulse" />
                    <span>Analyzing Portfolio Credentials...</span>
                  </h4>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest max-w-xs truncate">
                    {scanProgress < 40 ? "Indexing AWS Lambda configurations..." : scanProgress < 80 ? "Reading Java IO structures..." : "Computing match metrics..."}
                  </p>

                  {/* Progressive loading bar */}
                  <div className="w-full max-w-md h-1.5 bg-slate-950 rounded-full overflow-hidden mt-6 border border-white/5">
                    <div className="h-full bg-gradient-to-r from-orange-500 to-teal-400 transition-all duration-150" style={{ width: `${scanProgress}%` }} />
                  </div>
                </motion.div>
              )}

              {/* State 3: Assessment Result Panel */}
              {result && !scanning && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  {/* Score circle */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
                    <div>
                      <span className="font-mono text-[9px] text-teal-400 font-bold uppercase tracking-widest">
                        Index Matching Success
                      </span>
                      <h4 className="font-sans font-extrabold text-xl text-white mt-1">
                        {result.role}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-orange-500/20">
                      <BarChart2 className="w-5 h-5 text-orange-400 shrink-0" />
                      <div>
                        <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block">Fit Score</span>
                        <span className="font-sans font-extrabold text-lg text-white">
                          {result.score}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Reason */}
                  <div className="mt-5">
                    <h5 className="font-sans font-bold text-sm text-slate-400 flex items-center gap-2 mb-2">
                      <ShieldCheck className="w-4 h-4 text-teal-400" />
                      <span>AI Suitability Assessment</span>
                    </h5>
                    <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed bg-slate-950/40 border border-white/5 p-4 rounded-xl">
                      {result.reason}
                    </p>
                  </div>

                  {/* Matching Highlights */}
                  <div className="mt-5">
                    <h5 className="font-sans font-bold text-sm text-slate-400 mb-3">
                      Core Syncing Credentials:
                    </h5>
                    <ul className="space-y-2.5">
                      {result.highlights.map((high, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-2" />
                          <span className="font-sans text-xs sm:text-sm text-slate-300">{high}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommended project */}
                  <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-orange-500/5 to-teal-500/5 p-4 rounded-xl border border-white/5">
                    <div>
                      <span className="font-mono text-[8px] text-slate-500 uppercase tracking-wider block">Recommended Project To Inspect</span>
                      <span className="font-sans font-bold text-xs sm:text-sm text-white">
                        {result.recommendedProject}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Jump to Projects</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

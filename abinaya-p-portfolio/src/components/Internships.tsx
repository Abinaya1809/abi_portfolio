import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Building, Calendar, CheckCircle2, ChevronRight } from "lucide-react";
import SectionContainer from "./SectionContainer";
import { internshipsList } from "../data/portfolioData";
import { playClick, playHover } from "../utils/audio";

export default function Internships() {
  const [activeTab, setActiveTab] = useState(internshipsList[0].id);

  const activeInternship = internshipsList.find((intern) => intern.id === activeTab) || internshipsList[0];

  return (
    <SectionContainer id="internships" title="Professional Internships" subtitle="WORK EXPERIENCE">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-4 items-start">
        {/* Company selector tab list */}
        <div className="md:col-span-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 scrollbar-none border-b md:border-b-0 md:border-l border-white/5 pl-0 md:pl-2">
          {internshipsList.map((intern) => {
            const isActive = intern.id === activeTab;
            return (
              <button
                key={intern.id}
                onClick={() => {
                  playClick();
                  setActiveTab(intern.id);
                }}
                onMouseEnter={() => playHover()}
                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl font-sans font-semibold text-sm transition-all text-left whitespace-nowrap md:whitespace-normal w-full group cursor-pointer ${
                  isActive 
                    ? "text-orange-400" 
                    : "text-slate-400 hover:text-white hover:bg-slate-900/40"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeInternshipBg"
                    className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-teal-500/10 border-r-2 md:border-r-0 md:border-l-2 border-orange-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Building className="w-4 h-4 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold leading-tight">{intern.company}</span>
                  <span className="text-[10px] font-mono font-medium tracking-wider text-slate-500 mt-0.5 uppercase">
                    {intern.role.split(" ")[0]} Intern
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Details pane */}
        <div className="md:col-span-8 bg-slate-900/35 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md min-h-[300px] shadow-[0_0_50px_rgba(249,115,22,0.01)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeInternship.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                <div>
                  <h4 className="font-sans font-extrabold text-xl sm:text-2xl text-white">
                    {activeInternship.role}
                  </h4>
                  <p className="font-mono text-xs text-teal-400 mt-1 flex items-center gap-1.5 font-bold">
                    <Building className="w-3.5 h-3.5" />
                    <span>{activeInternship.company}</span>
                    <span className="text-slate-600">•</span>
                    <span>{activeInternship.location}</span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-orange-500/30 text-orange-400 rounded-lg font-mono text-xs font-bold self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{activeInternship.duration}</span>
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {activeInternship.bullets.map((bullet, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                      {bullet}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionContainer>
  );
}

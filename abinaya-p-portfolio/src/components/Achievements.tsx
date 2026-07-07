import React from "react";
import { motion } from "motion/react";
import { Award, CheckCircle2, Trophy, ArrowUpRight } from "lucide-react";
import SectionContainer from "./SectionContainer";
import { achievementsList, certificationsList } from "../data/portfolioData";
import { playHover } from "../utils/audio";

export default function Achievements() {
  return (
    <SectionContainer id="achievements" title="Achievements & Certifications" subtitle="ACCREDITATIONS">
      {/* Background decoration blur */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4">
        {/* Left: Academic Achievements */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="font-sans font-bold text-xl text-white flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-orange-400" />
            <span>Milestones &amp; Leadership</span>
          </h3>

          <div className="space-y-4">
            {achievementsList.map((ach, index) => (
              <motion.div
                key={index}
                className="bg-slate-900/30 hover:bg-slate-900/50 border border-white/5 hover:border-orange-500/15 p-5 rounded-xl flex gap-4 transition-all group"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => playHover()}
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 text-orange-400 group-hover:bg-orange-500/20 group-hover:scale-105 transition-all">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                    {ach.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Certifications list */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="font-sans font-bold text-xl text-white flex items-center gap-2 mb-6">
            <CheckCircle2 className="w-5 h-5 text-teal-400" />
            <span>Professional Credentials</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificationsList.map((cert, index) => (
              <motion.div
                key={index}
                className="bg-slate-950/40 hover:bg-slate-900/40 border border-white/5 hover:border-teal-400/25 p-5 rounded-xl flex flex-col justify-between gap-4 transition-all group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                onMouseEnter={() => playHover()}
              >
                <div>
                  <span className="font-mono text-[9px] text-teal-400 font-bold tracking-widest uppercase bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20 inline-block mb-3">
                    Verified Cert
                  </span>
                  <h4 className="font-sans font-bold text-sm sm:text-base text-slate-200 group-hover:text-teal-300 transition-colors leading-snug">
                    {cert.name}
                  </h4>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="font-mono text-[10px] text-slate-500">
                    {cert.issuer || "Online Portal"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                {/* Aesthetic laser grid background lines */}
                <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-teal-500/0 group-hover:bg-teal-500/5 rounded-full filter blur-xl pointer-events-none transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}

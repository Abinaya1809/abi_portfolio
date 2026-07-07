import React from "react";
import { motion } from "motion/react";
import { Layers, CheckCircle, Flame, Star } from "lucide-react";
import SectionContainer from "./SectionContainer";
import { skillsData } from "../data/portfolioData";
import { playHover } from "../utils/audio";

export default function Skills() {
  return (
    <SectionContainer id="skills" title="Technical Skillset" subtitle="EXPERTISE MATRIX">
      {/* Glow ball */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4">
        {/* Languages and Core Coding */}
        <motion.div
          className="bg-slate-900/30 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          onMouseEnter={() => playHover()}
        >
          <h3 className="font-sans font-bold text-lg text-white mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-orange-400" />
            <span>Programming Languages</span>
          </h3>

          <div className="space-y-6">
            {skillsData.languages.map((skill, index) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-sans font-bold text-sm text-slate-200 group-hover:text-orange-400 transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-orange-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cloud Systems and Dev Tools */}
        <motion.div
          className="bg-slate-900/30 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onMouseEnter={() => playHover()}
        >
          <h3 className="font-sans font-bold text-lg text-white mb-6 flex items-center gap-2">
            <Layers className="w-5 h-5 text-teal-400" />
            <span>Cloud Systems &amp; Dev Tools</span>
          </h3>

          <div className="space-y-6">
            {skillsData.tools.map((skill, index) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-sans font-bold text-sm text-slate-200 group-hover:text-teal-400 transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-teal-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Soft Skills & Interests */}
      <motion.div
        className="mt-12 bg-slate-900/20 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="font-sans font-bold text-lg text-white mb-6 flex items-center gap-2">
          <Flame className="w-5 h-5 text-rose-500" />
          <span>Core Soft Skills &amp; Attributes</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {skillsData.softSkills.map((skill, index) => (
            <motion.div
              key={skill}
              className="bg-slate-950/60 border border-white/5 hover:border-orange-500/20 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition-all hover:scale-[1.03]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <CheckCircle className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="font-sans font-semibold text-xs sm:text-sm text-slate-200">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  );
}

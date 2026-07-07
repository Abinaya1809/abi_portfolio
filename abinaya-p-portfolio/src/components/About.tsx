import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, MapPin, User, Mail, BookOpen, MessageSquare, Flame } from "lucide-react";
import SectionContainer from "./SectionContainer";
import { contactInfo, educationList, hobbiesList } from "../data/portfolioData";
import { playHover } from "../utils/audio";

export default function About() {
  return (
    <SectionContainer id="about" title="About & Education" subtitle="BIO & ACADEMICS">
      {/* Glow balls */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4 items-start">
        {/* Cybernetic terminal bio */}
        <motion.div 
          className="lg:col-span-5 bg-slate-900/40 border border-white/5 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_40px_rgba(45,212,191,0.03)]"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          onMouseEnter={() => playHover()}
        >
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
            <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-teal-500 animate-pulse" />
            <span className="font-mono text-xs text-slate-400">ABINAYA_PROFILE_DECODED.JSON</span>
          </div>

          <p className="text-slate-300 font-sans leading-relaxed text-sm sm:text-base">
            {contactInfo.summary}
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 bg-slate-950/50 p-3 rounded-xl border border-white/5">
              <MapPin className="w-5 h-5 text-orange-400 shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Current Location</span>
                <span className="font-sans text-sm text-slate-200">Coimbatore, Tamil Nadu, India</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-950/50 p-3 rounded-xl border border-white/5">
              <User className="w-5 h-5 text-teal-400 shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Academic Year</span>
                <span className="font-sans text-sm text-slate-200">B.Tech IT, Graduation 2027</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-950/50 p-3 rounded-xl border border-white/5">
              <Flame className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Hobbies & Interests</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {hobbiesList.slice(0, 3).map((h, idx) => (
                    <span key={idx} className="bg-slate-900 border border-white/5 text-slate-300 font-mono text-[10px] px-2 py-0.5 rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-950/50 p-3 rounded-xl border border-white/5">
              <BookOpen className="w-5 h-5 text-yellow-400 shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Languages</span>
                <span className="font-sans text-sm text-slate-200">Tamil (Native), English (Professional)</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education timeline */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-sans font-bold text-xl text-white flex items-center gap-2 mb-6">
            <GraduationCap className="w-5 h-5 text-orange-400" />
            <span>Academic Pathway</span>
          </h3>

          <div className="relative border-l border-orange-500/20 pl-6 sm:pl-8 ml-3 space-y-12">
            {educationList.map((edu, index) => (
              <motion.div 
                key={index}
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Timeline point */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border border-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-orange-400 to-rose-400" />
                </div>

                <div className="bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 hover:border-orange-500/20 p-5 rounded-xl transition-all shadow-md group">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-mono text-xs text-teal-400 font-semibold uppercase tracking-wider">
                      {edu.duration}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 font-mono text-[10px] font-bold self-start sm:self-center border border-orange-500/20">
                      {edu.gpaOrPercentage}
                    </span>
                  </div>

                  <h4 className="font-sans font-bold text-lg text-white mt-3 group-hover:text-orange-400 transition-colors">
                    {edu.degree}
                  </h4>

                  <p className="font-sans text-sm text-slate-300 mt-1">
                    {edu.institution}
                  </p>

                  <p className="font-sans text-xs text-slate-400 mt-2 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{edu.location}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}

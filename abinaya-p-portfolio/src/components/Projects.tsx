import React from "react";
import { motion } from "motion/react";
import { ExternalLink, Code2, Cpu, FileJson, ArrowRight } from "lucide-react";
import SectionContainer from "./SectionContainer";
import { projectsList, contactInfo } from "../data/portfolioData";
import { playClick, playHover } from "../utils/audio";

export default function Projects() {
  return (
    <SectionContainer id="projects" title="Academic Projects" subtitle="PORTFOLIO HIGHLIGHTS">
      {/* Background glow shadow */}
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 -mt-6">
        <p className="font-sans text-sm text-slate-300">
          Advanced serverless and object-oriented architectures developed for high performance.
        </p>
        <motion.a
          href={contactInfo.githubProjects}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold text-teal-400 hover:text-orange-400 transition-colors cursor-pointer group shrink-0"
          whileHover={{ x: 5 }}
          onClick={() => playClick()}
        >
          <span>VIEW ALL GITHUB REPOSITORIES</span>
          <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </motion.a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
        {projectsList.map((project, index) => {
          const isServerless = project.id.includes("serverless");
          return (
            <motion.div
              key={project.id}
              className="group relative bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 hover:border-orange-500/25 rounded-2xl p-6 sm:p-8 backdrop-blur-md transition-all duration-300 shadow-md hover:shadow-[0_0_50px_rgba(249,115,22,0.06)] flex flex-col justify-between"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => playHover()}
            >
              <div>
                {/* Card Header Tag */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="p-3 bg-slate-950 rounded-xl border border-white/10 text-orange-400 group-hover:text-teal-400 group-hover:border-teal-400/30 transition-colors">
                    {isServerless ? <Cpu className="w-6 h-6" /> : <Code2 className="w-6 h-6" />}
                  </div>
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest bg-slate-950/60 px-3 py-1 rounded-md border border-white/5">
                    {isServerless ? "AWS Cloud Infrastructure" : "Java Systems Automation"}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-sans font-extrabold text-xl sm:text-2xl text-white group-hover:text-orange-400 transition-colors">
                  {project.title}
                </h4>

                {/* Description */}
                <p className="font-sans text-sm text-slate-300 mt-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="mt-6 space-y-3.5 border-t border-b border-white/5 py-4 my-4">
                  {project.bulletPoints.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer stack & CTA link */}
              <div className="mt-4 pt-2">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-slate-950 border border-white/5 font-mono text-[10px] text-slate-300 px-2.5 py-1 rounded-lg group-hover:border-orange-500/10 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-950 border border-white/5 group-hover:border-orange-500/30 rounded-xl font-mono text-xs font-bold text-slate-300 group-hover:text-orange-400 transition-all cursor-pointer w-full sm:w-auto justify-center"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playClick()}
                >
                  <span>Inspect Repositories</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </div>

              {/* Glowing subtle back-shadow corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/0 group-hover:bg-orange-500/5 rounded-full filter blur-xl pointer-events-none transition-all duration-500" />
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}

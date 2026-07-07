import React from "react";
import { motion } from "motion/react";

interface SectionContainerProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function SectionContainer({ id, title, subtitle, children }: SectionContainerProps) {
  return (
    <section
      id={id}
      className="relative min-h-[60vh] py-20 px-4 md:px-8 flex flex-col justify-center items-center overflow-hidden border-b border-white/5"
    >
      <motion.div
        className="w-full max-w-7xl mx-auto z-10 flex flex-col h-full"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header top left of the section */}
        <div className="mb-12 overflow-visible pb-3 relative">
          {subtitle && (
            <span className="font-mono text-xs text-teal-400 font-bold uppercase tracking-widest block mb-1">
              {subtitle}
            </span>
          )}
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight uppercase">
            {title}
          </h2>
          <div className="h-[2px] bg-gradient-to-r from-orange-500 to-transparent mt-3 w-40" />
        </div>

        {/* Render child elements */}
        <div className="w-full">
          {children}
        </div>
      </motion.div>
    </section>
  );
}


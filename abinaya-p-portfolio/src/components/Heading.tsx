import React from "react";
import { motion } from "motion/react";

interface HeadingProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Heading({ id, children, className = "" }: HeadingProps) {
  return (
    <div className="overflow-visible pb-3 mb-6 relative">
      <motion.h2
        id={id}
        className={`font-sans font-bold text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-500 to-teal-400 tracking-tight select-none inline-block ${className}`}
        initial={{ scale: 0.7, opacity: 0, rotate: -3 }}
        whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 15,
          mass: 0.8
        }}
      >
        {children}
      </motion.h2>
      {/* Decorative underbar that grows with glow */}
      <motion.div 
        className="h-1 bg-gradient-to-r from-orange-500 to-teal-500 rounded-full mt-2"
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "100%", opacity: 0.8 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        style={{ maxWidth: "120px" }}
      />
    </div>
  );
}

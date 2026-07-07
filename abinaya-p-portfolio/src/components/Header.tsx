import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Terminal, Code2, Briefcase, FileText, Award, Layers } from "lucide-react";
import { contactInfo } from "../data/portfolioData";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "Home", href: "#hero", icon: Terminal },
    { label: "About", href: "#about", icon: FileText },
    { label: "Internships", href: "#internships", icon: Briefcase },
    { label: "Projects", href: "#projects", icon: Code2 },
    { label: "Skills", href: "#skills", icon: Layers },
    { label: "Achievements", href: "#achievements", icon: Award }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active link tracker
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.href.substring(1));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.href.substring(1));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-slate-950/80 backdrop-blur-md border-b border-orange-500/15 py-3 shadow-lg" 
            : "bg-transparent py-5"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <motion.a
            href="#hero"
            onClick={(e) => handleScrollTo(e, "#hero")}
            className="flex items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 via-rose-500 to-teal-400 p-0.5 flex items-center justify-center shadow-md shadow-orange-500/10">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-mono font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-teal-300">
                  AP
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 via-rose-500 to-teal-400 rounded-xl blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300 -z-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg text-white leading-tight tracking-tight group-hover:text-orange-400 transition-colors">
                {contactInfo.name}
              </span>
              <span className="font-mono text-[10px] text-teal-400 tracking-widest uppercase">
                Portfolio
              </span>
            </div>
          </motion.a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/40 border border-white/5 p-1.5 rounded-full backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`relative px-4 py-2 rounded-full font-sans text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    isActive 
                      ? "text-white" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-teal-500/20 border border-orange-500/30 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Quick Contact Button */}
          <div className="hidden md:block">
            <motion.a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="relative overflow-hidden inline-flex items-center justify-center p-0.5 rounded-xl bg-gradient-to-r from-orange-500 to-teal-400 font-sans font-medium text-sm text-white group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-slate-950 rounded-[10px] group-hover:bg-opacity-0">
                Contact Me
              </span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-300 hover:text-white hover:border-orange-500/30 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-lg md:hidden flex flex-col justify-center px-6"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          >
            <div className="flex flex-col gap-6 max-w-sm mx-auto w-full">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border ${
                      isActive 
                        ? "bg-gradient-to-r from-orange-500/10 to-teal-500/10 border-orange-500/30 text-orange-400" 
                        : "bg-slate-900/50 border-white/5 text-slate-300 hover:text-white"
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 10 }}
                  >
                    <item.icon className="w-6 h-6" />
                    <span className="font-sans font-semibold text-lg">{item.label}</span>
                  </motion.a>
                );
              })}
              <motion.a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "#contact")}
                className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-teal-500 text-center text-white font-sans font-bold shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                Hire Abinaya P
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

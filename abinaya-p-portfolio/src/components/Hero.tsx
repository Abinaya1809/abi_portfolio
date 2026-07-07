import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, ChevronDown, ChevronLeft, ChevronRight, Cpu, Terminal, Layers, Award, Sparkles, Play } from "lucide-react";
import { contactInfo } from "../data/portfolioData";
import { playClick, playHover, playSuccess } from "../utils/audio";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  metric: string;
  icon: React.ComponentType<any>;
  themeColor: string;
}

export default function Hero() {
  const [stage, setStage] = useState<"hidden" | "centered" | "revealed">("hidden");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 0,
      title: "Cloud Computing Architect",
      subtitle: "AWS Serverless Engineering Specialist",
      description: "Pioneering highly scalable microservice architectures utilizing AWS Lambda, API Gateway, and Amazon DynamoDB for real-time customer data telemetry.",
      tech: ["AWS Lambda", "API Gateway", "DynamoDB", "Cloud Computing"],
      metric: "94% Match Fit",
      icon: Cpu,
      themeColor: "from-orange-500 to-rose-500"
    },
    {
      id: 1,
      title: "Java Systems Automation",
      subtitle: "Optimized Desktop File Systems",
      description: "Developing robust object-oriented software utilities in Java to automate folder triage, folder stream management, and highly organized disk architectures.",
      tech: ["Java", "Java IO Streams", "Disk Automation", "OOP Logic"],
      metric: "95% Match Fit",
      icon: Terminal,
      themeColor: "from-teal-400 to-emerald-400"
    },
    {
      id: 2,
      title: "Full-Stack Web Developer",
      subtitle: "Vite, React & Cloud Telemetry",
      description: "Creating fluid, responsive application user interfaces styled with high-performance Tailwind utility variables, integrated seamlessly with backend cloud microservices.",
      tech: ["React", "Vite", "Tailwind CSS", "JavaScript ES6"],
      metric: "93% Match Fit",
      icon: Layers,
      themeColor: "from-purple-500 to-indigo-500"
    },
    {
      id: 3,
      title: "Symposium Research Leader",
      subtitle: "CIT Awarded Systems Presenter",
      description: "Presented research paper 'Gas Leakage Detection System' at CIT national technical fest, alongside organizing collegiate programming tournaments.",
      tech: ["Technical Research", "Public Speaking", "Event Management"],
      metric: "100% Commitment",
      icon: Award,
      themeColor: "from-amber-400 to-orange-500"
    }
  ];

  // Presentation transition: centered popup on blank bg, then details appear
  useEffect(() => {
    // Play startup chime
    playSuccess();
    setStage("centered");

    const timer = setTimeout(() => {
      setStage("revealed");
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 30;
    const y = (e.clientY - rect.top - rect.height / 2) / 30;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const nextSlide = () => {
    playClick();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    playClick();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const current = slides[currentSlide];
  const CurrentIcon = current.icon;

  return (
    <>
      <AnimatePresence mode="wait">
        {stage !== "revealed" ? (
          /* Blank background overlay with centered popup heading (Effect 1) */
          <motion.div
            key="hero-intro"
            className="fixed inset-0 bg-slate-950 z-50 flex flex-col items-center justify-center text-center p-6"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="max-w-4xl mx-auto">
              <motion.span
                className="font-mono text-xs text-orange-400 tracking-[0.4em] uppercase block mb-3 font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                INITIALIZING PORTFOLIO EXPERIENCE
              </motion.span>
              <motion.h1
                className="font-sans font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase select-none drop-shadow-[0_0_30px_rgba(249,115,22,0.4)]"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 15 }}
              >
                ABINAYA P
              </motion.h1>
              <motion.div
                className="h-1 bg-gradient-to-r from-orange-500 via-rose-500 to-teal-400 mx-auto mt-6"
                initial={{ width: 0 }}
                animate={{ width: "220px" }}
                transition={{ delay: 0.4, duration: 0.5 }}
              />
            </div>
          </motion.div>
        ) : (
          /* Revealed Main Hero Fold */
          <motion.section
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Visual background lighting elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full filter blur-[120px] pointer-events-none -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600/10 rounded-full filter blur-[120px] pointer-events-none -z-10 animate-pulse" />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
              {/* Left column: Text details */}
              <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 self-center lg:self-start px-3 py-1.5 rounded-full bg-slate-900 border border-orange-500/30 text-orange-400 font-mono text-xs mb-6 shadow-md shadow-orange-500/5"
                >
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>AI-READY INFORMATION TECHNOLOGY STUDENT</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="font-sans font-extrabold text-4xl sm:text-5xl xl:text-6xl text-white tracking-tight leading-none"
                >
                  Hi, I'm{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-500 to-teal-400">
                    {contactInfo.name}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-4 font-mono text-teal-400 font-semibold text-sm md:text-base tracking-widest uppercase"
                >
                  {contactInfo.title}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-6 text-slate-300 font-sans text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
                >
                  {contactInfo.summary}
                </motion.p>

                {/* Quick Contact Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                >
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-teal-500 hover:from-orange-600 hover:to-teal-600 rounded-xl font-sans font-bold text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 transition-all text-center cursor-pointer"
                  >
                    Explore Projects
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-white/10 text-white rounded-xl font-sans font-semibold transition-all text-center cursor-pointer"
                  >
                    Let's Connect
                  </a>
                </motion.div>

                {/* Social Icons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="mt-8 flex justify-center lg:justify-start gap-5 text-slate-400"
                >
                  {[
                    { icon: Github, href: contactInfo.github, label: "GitHub" },
                    { icon: Linkedin, href: contactInfo.linkedin, label: "LinkedIn" },
                    { icon: Mail, href: `mailto:${contactInfo.email}`, label: "Email" }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-slate-900 border border-white/5 rounded-xl hover:border-orange-500/40 hover:text-orange-400 transition-colors cursor-pointer"
                      whileHover={{ y: -4 }}
                      onClick={() => playClick()}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </motion.div>
              </div>

              {/* Right column: 3D Animated Slideshow (Replacing the Dragon section) */}
              <div className="lg:col-span-7 flex items-center justify-center w-full">
                <motion.div
                  className="relative w-full max-w-[620px] aspect-[16/10] sm:aspect-[16/9] rounded-2xl p-0.5 bg-gradient-to-r from-orange-500/20 to-teal-500/20 border border-white/5 bg-slate-950/80 shadow-[0_0_60px_rgba(249,115,22,0.06)] overflow-hidden select-none group"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: 1200
                  }}
                  animate={{
                    rotateX: mousePos.y,
                    rotateY: -mousePos.x
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 25 }}
                >
                  {/* Subtle technological matrix background decoration inside card */}
                  <div className="absolute inset-0 bg-slate-950/90" />
                  <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, rotateY: 45, scale: 0.95, translateZ: -50 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1, translateZ: 0 }}
                      exit={{ opacity: 0, rotateY: -45, scale: 0.95, translateZ: -50 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{ color: "#f9f9fa" }}
                      className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8"
                      onMouseEnter={() => playHover()}
                    >
                      {/* Top banner tag & score fit indicator */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${current.themeColor} text-white`}>
                            <CurrentIcon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[9px] text-teal-400 font-bold uppercase tracking-[0.2em]">
                            {current.subtitle}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-500 font-bold bg-slate-950 px-2.5 py-1 rounded border border-white/5">
                          {current.metric}
                        </span>
                      </div>

                      {/* Title & Body Description */}
                      <div className="my-4">
                        <h3 className="font-sans font-extrabold text-xl sm:text-2xl lg:text-3xl text-white group-hover:text-orange-400 transition-colors leading-tight">
                          {current.title}
                        </h3>
                        <p className="font-sans text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                          {current.description}
                        </p>
                      </div>

                      {/* Tech Stack list & Bottom controls */}
                      <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                        {current.tech.map((t) => (
                          <span key={t} className="bg-slate-950 text-slate-400 font-mono text-[9px] sm:text-[10px] px-2 py-0.5 rounded border border-white/5 uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Manual Arrow Controls */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
                    <button
                      onClick={prevSlide}
                      className="p-2 bg-slate-950/80 hover:bg-orange-500/20 border border-white/10 rounded-lg text-slate-400 hover:text-orange-400 cursor-pointer transition-colors"
                      aria-label="Previous Highlight"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-[10px] text-slate-500 font-bold">
                      0{currentSlide + 1} / 0{slides.length}
                    </span>
                    <button
                      onClick={nextSlide}
                      className="p-2 bg-slate-950/80 hover:bg-orange-500/20 border border-white/10 rounded-lg text-slate-400 hover:text-orange-400 cursor-pointer transition-colors"
                      aria-label="Next Highlight"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Glowing micro dot indicator */}
                  <div className="absolute bottom-4 left-4 flex gap-1.5 z-20">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          playClick();
                          setCurrentSlide(idx);
                        }}
                        className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === currentSlide ? "bg-orange-500 w-4" : "bg-slate-800"
                        }`}
                        aria-label={`Go to highlight ${idx + 1}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-[0.2em] mb-2 font-semibold">
                Scroll to explore Abinaya's details
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="p-1.5 rounded-full bg-slate-900 border border-white/5 cursor-pointer text-orange-400 hover:text-white hover:border-orange-500/50 transition-all"
                onClick={() => {
                  playClick();
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

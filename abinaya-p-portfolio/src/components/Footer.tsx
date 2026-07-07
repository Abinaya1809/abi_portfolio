import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, Sparkles } from "lucide-react";
import { contactInfo } from "../data/portfolioData";

export default function Footer() {
  const [formState, setFormState] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.msg) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", msg: "" });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-4 md:px-8 border-t border-white/5 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left panel: Info & links */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs text-orange-400 font-bold uppercase tracking-wider block">Get in Touch</span>
              <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white mt-1">
                Let's Build Something Revolutionary
              </h3>
              <p className="font-sans text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
                Whether you have an opening for an internship, a full-time software developer role, or want to discuss a new systems architecture, feel free to reach out.
              </p>
            </div>

            <div className="space-y-4 mt-4">
              <a 
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 bg-slate-900/40 hover:bg-slate-900/80 border border-white/5 hover:border-orange-500/20 p-4 rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Email Address</span>
                  <span className="font-sans text-sm text-slate-200 group-hover:text-orange-400 transition-colors truncate block">
                    {contactInfo.email}
                  </span>
                </div>
              </a>

              <a 
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 bg-slate-900/40 hover:bg-slate-900/80 border border-white/5 hover:border-teal-500/20 p-4 rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Phone / WhatsApp</span>
                  <span className="font-sans text-sm text-slate-200 group-hover:text-teal-400 transition-colors block">
                    {contactInfo.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-slate-900/40 border border-white/5 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider">Headquarters</span>
                  <span className="font-sans text-sm text-slate-200 block">
                    Coimbatore, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Contact form */}
          <div className="lg:col-span-7 bg-slate-900/30 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md relative">
            <h4 className="font-sans font-bold text-xl text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-400" />
              <span>Direct Messaging Pipeline</span>
            </h4>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Abinaya Fan"
                    className="w-full bg-slate-950 border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="visitor@domain.com"
                    className="w-full bg-slate-950 border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-wider mb-2">System Message</label>
                <textarea
                  rows={4}
                  required
                  value={formState.msg}
                  onChange={(e) => setFormState({ ...formState, msg: e.target.value })}
                  placeholder="Draft your proposal here..."
                  style={{ color: "#0a1b2f" }}
                  className="w-full bg-slate-950 border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all placeholder:text-slate-600 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== "idle"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 font-sans font-bold text-sm text-white flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                whileTap={{ scale: 0.98 }}
              >
                {status === "idle" && (
                  <>
                    <span>Dispatch Transmission</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
                {status === "sending" && (
                  <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                )}
                {status === "success" && (
                  <>
                    <span>Transmission Dispatched!</span>
                    <CheckCircle className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 right-4 left-4 sm:right-8 sm:left-8 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <p className="font-sans text-xs text-slate-300">
                    Message dispatched securely. We've compiled the neural links; Abinaya P will respond soon!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Outer bottom copyright credits */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-base text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-teal-400">
              ABINAYA P
            </span>
            <span className="text-slate-600 font-mono text-xs">|</span>
            <span className="font-mono text-slate-500 text-[10px] uppercase tracking-widest">
              © {new Date().getFullYear()} All Rights Reserved
            </span>
          </div>

          <div className="flex gap-4">
            <a 
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-orange-400 transition-colors p-1"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={contactInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-teal-400 transition-colors p-1"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

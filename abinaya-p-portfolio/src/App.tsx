/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import CanvasBackground from "./components/CanvasBackground";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import AIWidget from "./components/AIWidget";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 bg-transparent font-sans selection:bg-orange-500/30 selection:text-white overflow-x-hidden">
      {/* Dynamic 3D interactive particle background */}
      <CanvasBackground />

      {/* Responsive Header Menu */}
      <Header />

      <main className="relative">
        {/* Hero Spotlight Header with Dragon-Flames Title Card */}
        <Hero />

        {/* Biography & Academic Pathway Timeline */}
        <About />

        {/* Interactive Internships Detail View */}
        <Internships />

        {/* Dynamic Bento Projects Grid */}
        <Projects />

        {/* Glowing Skill Meters */}
        <Skills />

        {/* Interactive Career Alignment Engine */}
        <AIWidget />

        {/* Milestones & Plaques */}
        <Achievements />
      </main>

      {/* Messenger & Direct Transmission Footer */}
      <Footer />
    </div>
  );
}


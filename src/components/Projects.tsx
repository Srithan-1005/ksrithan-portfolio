import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, Project } from '../data/projects';
import { ArrowUpRight, Github, Sparkles, ChevronRight, ChevronLeft, Layers, CheckCircle2 } from 'lucide-react';

export const Projects = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const currentProject: Project = projects[activeProjectIndex];

  const nextProject = () => {
    setActiveProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#09090B] text-white relative overflow-hidden dark-canvas-grid"
    >
      {/* Ambient Dark Canvas Lighting */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#3D6460]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-blue-900/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Header & Counter Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#A1C5C1] shadow-[0_0_8px_#A1C5C1]" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                02 // Selected Works & Architectures
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              Featured Systems<span className="text-[#A1C5C1]">.</span>
            </h2>
          </div>

          {/* Project Counter & Arrows */}
          <div className="flex items-center gap-4 self-start sm:self-end">
            <span className="font-mono text-sm tracking-widest text-zinc-400">
              <span className="text-white font-medium text-lg">0{activeProjectIndex + 1}</span> / 0{projects.length}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={prevProject}
                aria-label="Previous Project"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextProject}
                aria-label="Next Project"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Selector Horizontal Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => setActiveProjectIndex(idx)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                activeProjectIndex === idx
                  ? 'bg-white text-zinc-950 font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <span>{proj.number}</span>
              <span>{proj.title}</span>
              {proj.liveUrl && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          ))}
        </div>

        {/* Active Project Main Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Left Column: Information, Specs, Highlights */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div>
                {/* Category & Status */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase bg-[#A1C5C1]/15 text-[#A1C5C1] border border-[#A1C5C1]/30">
                    {currentProject.category}
                  </span>
                  {currentProject.stats && (
                    <span className="text-xs font-mono text-zinc-400">
                      • {currentProject.stats}
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
                  {currentProject.title}
                </h3>
                <p className="text-lg font-light text-zinc-300 leading-snug mb-6">
                  {currentProject.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-zinc-400 leading-relaxed font-normal mb-6">
                  {currentProject.description}
                </p>

                {/* Key Architectural Features */}
                <div className="space-y-2.5 mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 block mb-3">
                    Architectural Highlights
                  </span>
                  {currentProject.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A1C5C1] mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 block mb-2.5">
                    Technology Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#A1C5C1] text-zinc-950 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#8eb5b1] transition-all shadow-md group"
                  >
                    <span>Launch Live Demo</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Codebase</span>
                </a>
              </div>
            </div>

            {/* Right Column: Visual Device Mockup & Interactive Frame */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="rounded-2xl border border-white/15 bg-zinc-900/90 shadow-2xl overflow-hidden backdrop-blur-xl flex flex-col h-full min-h-[420px] sm:min-h-[480px]">
                {/* Browser Title Bar / Chrome */}
                <div className="px-4 py-3 bg-zinc-950/80 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>

                  <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400 max-w-[280px] truncate">
                    {currentProject.liveUrl ? currentProject.liveUrl : `https://${currentProject.id}.local`}
                  </div>

                  <div className="flex items-center gap-2 text-zinc-500">
                    <span className="text-[11px] font-mono uppercase">{currentProject.number}</span>
                  </div>
                </div>

                {/* Mockup Canvas Screen */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-gradient-to-b from-zinc-900 via-zinc-950 to-black relative">
                  {/* Decorative background grid & badges */}
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#A1C5C1]" />
                      <span>SYSTEM ARCHITECTURE PREVIEW</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px]">
                      STATUS // OPERATIONAL
                    </span>
                  </div>

                  {/* High Craft System Simulation Graphic */}
                  <div className="my-auto py-8">
                    {currentProject.id === 'crave-dash' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                              CD
                            </div>
                            <div>
                              <div className="text-sm font-medium text-white">Live Ordering Engine</div>
                              <div className="text-xs text-zinc-400 font-mono">Dynamic Pricing & GPS Dispatch</div>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono">
                            ACTIVE
                          </span>
                        </div>

                        <div className="p-4 rounded-xl bg-[#A1C5C1]/10 border border-[#A1C5C1]/30 flex items-start gap-3">
                          <Sparkles className="w-5 h-5 text-[#A1C5C1] mt-0.5 shrink-0" />
                          <div>
                            <div className="text-xs font-mono text-[#A1C5C1] uppercase tracking-wider">
                              AI Dining Recommendation Agent
                            </div>
                            <div className="text-xs text-zinc-300 mt-1">
                              "Looking for high-protein meals under $15 within 20 mins delivery window"
                            </div>
                            <div className="text-[11px] font-mono text-zinc-400 mt-2">
                              Output: RAG Retrieval + Vector Similarity match across 40+ restaurant menus.
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                            <div className="text-zinc-400 text-[10px]">RESPONSE</div>
                            <div className="text-white font-medium mt-0.5">140ms</div>
                          </div>
                          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                            <div className="text-zinc-400 text-[10px]">ROLES</div>
                            <div className="text-white font-medium mt-0.5">Dual RBAC</div>
                          </div>
                          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                            <div className="text-zinc-400 text-[10px]">DEPLOYED</div>
                            <div className="text-white font-medium mt-0.5">Vercel Edge</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {currentProject.id === 'medquery-ai' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-400/20">
                          <div className="flex items-center justify-between text-xs font-mono text-blue-300 mb-2">
                            <span>DOCUMENT PIPELINE</span>
                            <span>PDF / LAB REPORT PARSED</span>
                          </div>
                          <div className="text-sm font-medium text-white mb-1">
                            Diagnostic Blood Panel & Prescription Extractor
                          </div>
                          <div className="text-xs text-zinc-400 font-mono">
                            Biomarkers parsed: Hemoglobin, WBC, Platelets, Fasting Glucose
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                            <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
                            <span>Multilingual LLM Triage</span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            Simplifies complex medical terminology into accessible, patient-friendly insights in English, Hindi, and regional languages.
                          </p>
                        </div>
                      </div>
                    )}

                    {currentProject.id === 'campus-pilot' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-400/20">
                          <div className="flex items-center justify-between text-xs font-mono text-purple-300 mb-2">
                            <span>INSTITUTIONAL METRICS</span>
                            <span>REAL-TIME AUDIT</span>
                          </div>
                          <div className="text-sm font-medium text-white mb-1">
                            Predictive Student Attendance & Risk Engine
                          </div>
                          <div className="text-xs text-zinc-400 font-mono">
                            Early-warning alerts generated for students falling below 75% threshold
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-zinc-400 text-[10px]">ACCESS ROLES</div>
                            <div className="text-white font-medium mt-1">Student / Faculty / Admin</div>
                          </div>
                          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-zinc-400 text-[10px]">QUERY INTERFACE</div>
                            <div className="text-white font-medium mt-1">NLP Schedule Retrieval</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {currentProject.id === 'pixella-ai' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/20">
                          <div className="flex items-center justify-between text-xs font-mono text-amber-300 mb-2">
                            <span>ATS OPTIMIZATION</span>
                            <span>BENCHMARK: 94 / 100</span>
                          </div>
                          <div className="text-sm font-medium text-white mb-1">
                            Intelligent Resume Taxonomy & Skill Gap Map
                          </div>
                          <div className="text-xs text-zinc-400 font-mono">
                            Matched: React.js, Full Stack, REST APIs, Microservices
                          </div>
                        </div>

                        <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-300">
                          <span className="font-mono text-zinc-400 block mb-1">JOB PROFILE RECOMMENDATION:</span>
                          Junior Full-Stack Engineer / Frontend Engineer at High-Growth AI Startup.
                        </div>
                      </div>
                    )}

                    {currentProject.id === 'food-munch' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/20">
                          <div className="flex items-center justify-between text-xs font-mono text-rose-300 mb-2">
                            <span>DEPLOYED WEB APP</span>
                            <span>RESTAURANT SHOWCASE</span>
                          </div>
                          <div className="text-sm font-medium text-white mb-1">
                            Interactive Culinary & Dining Showcase
                          </div>
                          <div className="text-xs text-zinc-400 font-mono">
                            restaurant-management-sable.vercel.app
                          </div>
                        </div>

                        <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-300">
                          <span className="font-mono text-zinc-400 block mb-1">UX HIGHLIGHT:</span>
                          Mobile-first responsive layouts, interactive food categories, fast asset delivery.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Bar of Mockup */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>STATUS: REPOSITORY VERIFIED</span>
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors flex items-center gap-1"
                    >
                      <span>VIEW ON GITHUB</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

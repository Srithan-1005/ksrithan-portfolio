import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, Project } from '../data/projects';
import {
  ArrowUpRight,
  Github,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ExternalLink,
  Monitor,
  RefreshCw,
  Maximize2,
} from 'lucide-react';

export const Projects = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [iframeKey, setIframeKey] = useState(0);
  const currentProject: Project = projects[activeProjectIndex];

  const nextProject = () => {
    setActiveProjectIndex((prev) => (prev + 1) % projects.length);
    setIframeKey((k) => k + 1);
  };

  const prevProject = () => {
    setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setIframeKey((k) => k + 1);
  };

  const selectProject = (index: number) => {
    setActiveProjectIndex(index);
    setIframeKey((k) => k + 1);
  };

  const refreshIframe = () => setIframeKey((k) => k + 1);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#09090B] text-white relative overflow-hidden dark-canvas-grid"
    >
      {/* Ambient Dark Canvas Lighting */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#3D6460]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-blue-900/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#A1C5C1] shadow-[0_0_8px_#A1C5C1]" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                03 // Selected Works & Live Demos
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              Featured Systems<span className="text-[#A1C5C1]">.</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400 font-light">
              Interact directly with live deployed applications — no screenshots.
            </p>
          </div>

          {/* Counter & Nav Arrows */}
          <div className="flex items-center gap-4 self-start sm:self-end">
            <span className="font-mono text-sm tracking-widest text-zinc-400">
              <span className="text-white font-medium text-lg">
                {String(activeProjectIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(projects.length).padStart(2, '0')}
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

        {/* Project Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => selectProject(idx)}
              className={`px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 shrink-0 ${
                activeProjectIndex === idx
                  ? 'bg-white text-zinc-950 font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <span>{proj.number}</span>
              <span>{proj.title}</span>
              {proj.liveUrl && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* Main Stage: Two Column - Live Preview Left, Details Right */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          >
            {/* LEFT: Live Browser Preview Frame */}
            <div className="xl:col-span-7 flex flex-col">
              <div className="rounded-2xl border border-white/15 bg-zinc-900/90 shadow-2xl overflow-hidden flex flex-col h-full min-h-[400px] sm:min-h-[500px] xl:min-h-[560px]">
                {/* Browser Chrome / Title Bar */}
                <div className="px-4 py-3 bg-zinc-950/90 border-b border-white/10 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>

                  {/* URL Bar */}
                  <div className="flex-1 mx-4">
                    <div className="px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-zinc-400 flex items-center gap-2 max-w-[360px] mx-auto">
                      <span className="text-emerald-400 text-[10px] shrink-0">🔒</span>
                      <span className="truncate">
                        {currentProject.liveUrl
                          ? currentProject.liveUrl.replace('https://', '')
                          : `${currentProject.id}.preview`}
                      </span>
                    </div>
                  </div>

                  {/* Toolbar */}
                  <div className="flex items-center gap-2">
                    {currentProject.liveUrl && (
                      <>
                        <button
                          onClick={refreshIframe}
                          title="Refresh preview"
                          className="p-1.5 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={currentProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Open in new tab"
                          className="p-1.5 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </a>
                      </>
                    )}
                    <span className="font-mono text-[10px] text-zinc-500 ml-1">
                      {currentProject.number}
                    </span>
                  </div>
                </div>

                {/* Live Iframe Preview or Placeholder */}
                <div className="flex-1 relative bg-white overflow-hidden" style={{ minHeight: '460px' }}>
                  {currentProject.liveUrl && currentProject.hasLivePreview ? (
                    <iframe
                      key={`${currentProject.id}-${iframeKey}`}
                      src={currentProject.liveUrl}
                      title={`${currentProject.title} Live Demo`}
                      className="w-full h-full border-0"
                      style={{ minHeight: '460px' }}
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                    />
                  ) : (
                    /* Placeholder for projects without live URL */
                    <div className="w-full h-full bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex flex-col items-center justify-center gap-5 p-8 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Monitor className="w-8 h-8 text-zinc-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-zinc-300 mb-1">
                          {currentProject.title}
                        </p>
                        <p className="text-xs text-zinc-500 font-mono max-w-xs mx-auto">
                          Source code available on GitHub. Live deployment coming soon.
                        </p>
                      </div>
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-mono uppercase tracking-wider transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Source Code</span>
                      </a>
                    </div>
                  )}

                  {/* Live Indicator Badge */}
                  {currentProject.liveUrl && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 pointer-events-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVE PREVIEW</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT: Project Details Panel */}
            <div className="xl:col-span-5 flex flex-col justify-between space-y-5">
              {/* Top: Category, Title, Description */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border"
                    style={{
                      backgroundColor: `${currentProject.accent}18`,
                      color: currentProject.accent,
                      borderColor: `${currentProject.accent}50`,
                    }}
                  >
                    {currentProject.category}
                  </span>
                  {currentProject.stats && (
                    <span className="text-[11px] font-mono text-zinc-400">
                      {currentProject.stats}
                    </span>
                  )}
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                  {currentProject.title}
                </h3>
                <p className="text-base font-light text-zinc-300 leading-snug mb-4">
                  {currentProject.tagline}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {currentProject.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block">
                  Key Features
                </span>
                {currentProject.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2
                      className="w-3.5 h-3.5 mt-0.5 shrink-0"
                      style={{ color: currentProject.accent }}
                    />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">
                  Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.06] border border-white/10 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all shadow-md group hover:opacity-90"
                    style={{ backgroundColor: currentProject.accent, color: '#09090B' }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live App</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

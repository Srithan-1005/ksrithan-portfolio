import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Terminal, Cpu } from 'lucide-react';

export const Hero = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] lg:min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 lg:px-16 overflow-hidden paper-grain"
    >
      {/* Artistic Ambient Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] rounded-full bg-gradient-to-br from-[#A1C5C1]/30 via-[#E3ECE9]/40 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-[5%] left-[-10%] w-[40vw] h-[40vw] max-w-[550px] max-h-[550px] rounded-full bg-gradient-to-tr from-[#C7DCD8]/25 via-[#F2EFEB]/60 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Top Meta row */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-4"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Portfolio '26
          </span>
          <span className="text-zinc-300">•</span>
          <span className="font-mono text-xs tracking-wider text-zinc-600">
            HYDERABAD, INDIA
          </span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/[0.08] backdrop-blur-sm text-[11px] font-mono tracking-wider text-zinc-700 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>OPEN FOR INTERNSHIPS & NEW ROLES</span>
        </div>
      </motion.div>

      {/* Center Giant Stacked Name & Headline */}
      <div className="my-auto py-10 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col"
        >
          {/* Subheading / Identity Label */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="w-6 h-[1px] bg-zinc-400" />
            <span className="font-mono text-xs sm:text-sm tracking-widest uppercase text-zinc-600 font-medium">
              Software Engineer & AI Architect
            </span>
          </div>

          {/* Massive Editorial Display Name */}
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black tracking-tighter text-zinc-950 uppercase leading-[0.88] select-none">
            <span className="block hover:text-[#3D6460] transition-colors duration-300">
              SRITHAN
            </span>
            <span className="block text-zinc-800/90 hover:text-zinc-950 transition-colors duration-300">
              KONTHAM<span className="text-[#5F928C]">.</span>
            </span>
          </h1>

          {/* Professional Narrative, Photo Card & Core Philosophy */}
          <div className="mt-8 sm:mt-10 max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-6">
              <p className="text-lg sm:text-xl lg:text-2xl font-light text-zinc-700 leading-relaxed">
                Building intelligent digital experiences through code and AI.
                Specialized in crafting <span className="font-medium text-zinc-950">scalable React.js architectures</span>, high-performance backend APIs, and applied <span className="font-medium text-zinc-950">LLM & RAG platforms</span>.
              </p>

              <div className="flex flex-col gap-2 pt-2 border-t border-black/10">
                <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest">
                  Current Focus
                </span>
                <span className="text-xs text-zinc-700 font-mono leading-relaxed">
                  B.Tech CSE '27 • CVR College of Engg • 450+ Algorithmic Challenges Solved
                </span>
              </div>
            </div>

            {/* Profile Photo Display Card */}
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#A1C5C1] to-emerald-400 opacity-30 blur-lg group-hover:opacity-60 transition duration-500" />
                <div className="relative w-44 sm:w-52 h-56 sm:h-64 rounded-2xl overflow-hidden border-2 border-white/80 shadow-xl bg-zinc-900">
                  <img
                    src="/srithan.jpg"
                    alt="K. Srithan"
                    className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-white text-[11px] font-mono leading-tight">
                    <span className="font-bold block">K. SRITHAN</span>
                    <span className="text-zinc-300 text-[10px]">Hyderabad, IN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 transition-all duration-300 shadow-md hover:shadow-xl font-mono text-xs uppercase tracking-widest"
            >
              <span>Explore Projects</span>
              <div className="w-6 h-6 rounded-full bg-[#A1C5C1] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-black/15 bg-white/70 hover:bg-white text-zinc-900 hover:border-black/30 transition-all duration-200 font-mono text-xs uppercase tracking-widest backdrop-blur-sm shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </button>

            <a
              href="https://github.com/Srithan-1005"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-4 rounded-full text-zinc-600 hover:text-zinc-950 transition-colors font-mono text-xs uppercase tracking-widest"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>github.com/Srithan-1005</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Floating Stats Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-black/[0.08]"
      >
        <div className="flex flex-col">
          <span className="font-mono text-2xl sm:text-3xl font-light text-zinc-900 tracking-tight">
            450<span className="text-[#5F928C]">+</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
            DSA Problems Solved
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-2xl sm:text-3xl font-light text-zinc-900 tracking-tight">
            8.35
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
            B.Tech CSE CGPA
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-2xl sm:text-3xl font-light text-zinc-900 tracking-tight">
            05<span className="text-[#5F928C]">+</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
            Full-Stack Systems
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-2xl sm:text-3xl font-light text-zinc-900 tracking-tight flex items-center gap-1.5">
            2027
            <Cpu className="w-4 h-4 text-[#5F928C]" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
            CVR College of Engg
          </span>
        </div>
      </motion.div>
    </section>
  );
};

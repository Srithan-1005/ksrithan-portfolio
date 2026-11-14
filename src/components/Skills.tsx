import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { Code, Terminal, Server, Cpu, Database, Wrench, CheckCircle, Sparkles } from 'lucide-react';

export const Skills = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(skillCategories[0].id);

  const activeCategory = skillCategories.find((cat) => cat.id === activeCategoryId) || skillCategories[0];

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'languages':
        return <Code className="w-4 h-4" />;
      case 'frontend':
        return <Terminal className="w-4 h-4" />;
      case 'backend':
        return <Server className="w-4 h-4" />;
      case 'ai-ml':
        return <Cpu className="w-4 h-4" />;
      case 'databases':
        return <Database className="w-4 h-4" />;
      case 'tools':
        return <Wrench className="w-4 h-4" />;
      default:
        return <Code className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#E8EFEA] border-y border-black/[0.08] relative paper-grain"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#385C58]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#2A4542]">
            03 // Engineering Capabilities
          </span>
        </div>

        {/* Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950">
              The tools I build with<span className="text-[#385C58]">.</span>
            </h2>
            <p className="mt-3 text-lg text-zinc-700 font-light max-w-2xl">
              From foundational algorithms and systems programming to modern reactive interfaces and generative AI orchestration.
            </p>
          </div>

          <div className="font-mono text-xs text-zinc-600 bg-white/70 px-4 py-2 rounded-full border border-black/10 self-start md:self-end">
            <span>6 CORE DISCIPLINES • 30+ TECHNOLOGIES</span>
          </div>
        </div>

        {/* Interactive Discipline Category Grid & Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Categories List (Left) */}
          <div className="lg:col-span-5 flex flex-col space-y-2.5">
            {skillCategories.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategoryId(category.id)}
                  onMouseEnter={() => setActiveCategoryId(category.id)}
                  className={`group text-left p-5 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                    isActive
                      ? 'bg-zinc-950 text-white shadow-lg border-zinc-950 translate-x-1.5'
                      : 'bg-white/70 hover:bg-white text-zinc-800 border-black/5 hover:border-black/15'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#A1C5C1] text-zinc-950'
                          : 'bg-black/[0.04] text-zinc-700 group-hover:bg-black/[0.08]'
                      }`}
                    >
                      {getCategoryIcon(category.id)}
                    </div>
                    <div>
                      <span className="font-medium text-base tracking-tight block">
                        {category.name}
                      </span>
                      <span
                        className={`text-xs font-mono mt-0.5 block ${
                          isActive ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {category.skills.length} competencies
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs ${
                      isActive ? 'text-[#A1C5C1]' : 'text-zinc-400 opacity-0 group-hover:opacity-100'
                    } transition-opacity`}
                  >
                    SELECT →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Display & Detailed Stack Cards (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm backdrop-blur-md min-h-[460px] flex flex-col justify-between">
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-6 border-b border-black/[0.08] mb-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-1">
                      Discipline Focus
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                      {activeCategory.name}
                    </h3>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#E3ECE9] text-[#2A4542] text-xs font-mono font-medium border border-[#A1C5C1]/40">
                    {activeCategory.skills.length} Items
                  </span>
                </div>

                <p className="text-sm text-zinc-600 mb-8 leading-relaxed">
                  {activeCategory.description}
                </p>

                {/* Skills Badges Grid */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {activeCategory.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                          skill.featured
                            ? 'bg-[#F7F6F2] border-black/10 shadow-2xs hover:border-[#385C58]/40'
                            : 'bg-white/60 border-black/5 hover:border-black/15'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-semibold text-sm text-zinc-900 tracking-tight">
                            {skill.name}
                          </span>
                          {skill.featured && (
                            <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#385C58] bg-[#E3ECE9] px-2 py-0.5 rounded-full">
                              <Sparkles className="w-2.5 h-2.5" />
                              Core
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono text-zinc-500">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Insight Footer */}
              <div className="mt-8 pt-6 border-t border-black/[0.08] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#385C58]" />
                  <span>Production verified across real-world codebases</span>
                </span>
                <span className="hidden sm:inline">2023 — Present</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

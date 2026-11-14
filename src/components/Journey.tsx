import { motion } from 'framer-motion';
import { educationList } from '../data/credentials';
import { GraduationCap, MapPin, Calendar, GitBranch } from 'lucide-react';

export const Journey = () => {
  const milestones = [
    {
      year: "2024 — Present",
      title: "Generative AI Systems & Full-Stack Products",
      tagline: "Building CraveDash, MedQuery AI, and Campus Pilot",
      desc: "Architecting end-to-end applications integrating OpenAI LLM APIs, LangChain, RAG vector pipelines, and responsive React component libraries. Focusing on high-impact user problems in healthcare, education, and delivery.",
      badge: "ACTIVE FOCUS"
    },
    {
      year: "2023 — 2024",
      title: "Full-Stack Specialization & Backend Architecture",
      tagline: "NextWave CCBP 4.0 Specialization & REST APIs",
      desc: "Built scalable Node.js/Express backends, structured PostgreSQL schemas, mastered authentication pipelines (JWT/RBAC), and mastered modern state management in React.js.",
      badge: "CREDENTIALED"
    },
    {
      year: "2023",
      title: "Algorithmic Foundation & 450+ DSA Milestone",
      tagline: "Continuous problem-solving on LeetCode & CodeChef",
      desc: "Developed a deep intuition for computational complexity, recursion, graph algorithms, and dynamic programming with 450+ verified solutions across major competitive platforms.",
      badge: "FOUNDATIONAL"
    }
  ];

  return (
    <section
      id="journey"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-b border-black/[0.08] bg-[#F7F6F2] paper-grain relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            04 // Academic Track & Trajectory
          </span>
        </div>

        {/* Section Headline */}
        <div className="mb-20">
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950">
            Education & Journey<span className="text-[#5F928C]">.</span>
          </h2>
          <p className="mt-3 text-lg text-zinc-700 font-light max-w-2xl">
            A rigorous computer science background grounded in theoretical fundamentals, competitive programming, and practical software engineering.
          </p>
        </div>

        {/* Two Columns: Formal Academic Degrees (Left) & Engineering Milestones (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Formal Education Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-black/10">
              <GraduationCap className="w-4 h-4 text-zinc-500" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Formal Academic Credentials
              </span>
            </div>

            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Score Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#E3ECE9] text-[#2A4542] text-xs font-mono font-semibold border border-[#A1C5C1]/40">
                    {edu.score}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* Degree & College */}
                <h3 className="text-xl font-bold text-zinc-900 tracking-tight">
                  {edu.degree}
                </h3>
                <div className="flex items-center gap-2 text-sm text-zinc-600 font-medium mt-1 mb-4">
                  <span>{edu.institution}</span>
                  <span className="text-zinc-300">•</span>
                  <span className="flex items-center gap-1 text-xs text-zinc-400 font-mono">
                    <MapPin className="w-3 h-3" />
                    {edu.location}
                  </span>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-1.5 pt-3 border-t border-black/[0.06] text-xs text-zinc-600 leading-relaxed">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-zinc-400 mt-1.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Practical Engineering Milestones */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-black/10">
              <GitBranch className="w-4 h-4 text-zinc-500" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Development Milestones
              </span>
            </div>

            <div className="relative pl-6 border-l-2 border-black/10 space-y-8 pt-2">
              {milestones.map((m, mIdx) => (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: mIdx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#5F928C] group-hover:bg-[#5F928C] transition-colors" />

                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="font-mono text-xs text-zinc-400">
                      {m.year}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-black/[0.04] text-zinc-600 font-medium">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                    {m.title}
                  </h3>
                  <div className="text-xs font-mono text-[#487570] font-medium mb-2">
                    {m.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {m.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { Bot, Brain, Database, Terminal, Cpu } from 'lucide-react';

export const AIPhilosophy = () => {
  const pillars = [
    {
      icon: <Brain className="w-5 h-5 text-[#5F928C]" />,
      num: "01",
      title: "Context & LLM Orchestration",
      description:
        "Moving beyond raw prompt engineering. Architecting deterministic system states, structured JSON schemas, tool calling protocols, and robust error recovery around non-deterministic language models."
    },
    {
      icon: <Database className="w-5 h-5 text-blue-500" />,
      num: "02",
      title: "High-Fidelity RAG Pipelines",
      description:
        "Building domain-grounded retrieval architectures with smart text chunking, hybrid keyword + vector semantic search, and re-ranking to deliver hallucination-free factual answers from medical reports and complex docs."
    },
    {
      icon: <Bot className="w-5 h-5 text-purple-500" />,
      num: "03",
      title: "Agentic Systems & Tool Use",
      description:
        "Designing goal-driven agents equipped with external APIs, database lookup tools, and step-by-step reflection loops capable of breaking down ambiguous queries into verified, executable sub-tasks."
    },
    {
      icon: <Terminal className="w-5 h-5 text-emerald-500" />,
      num: "04",
      title: "Frontend Craft & Sub-Second UX",
      description:
        "Believing that powerful AI is useless without exceptional human ergonomics. Crafting responsive React.js interfaces, streaming token responses, fluid loading states, and accessible interactions."
    }
  ];

  return (
    <section
      id="ai-focus"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#F7F6F2] paper-grain relative border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            05 // AI Philosophy & Architecture
          </span>
        </div>

        {/* Section Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950 leading-tight">
              Bridging Web Engineering & Applied AI<span className="text-[#5F928C]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-zinc-600 font-light leading-relaxed">
              Software is evolving from static buttons to intelligent interfaces. I design software where generative models, structured data, and modern frontend precision converge.
            </p>
          </div>
        </div>

        {/* Four Architecture Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.08] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:border-black/20"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-black/[0.04] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-xs text-zinc-400 font-medium">
                    {pillar.num}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-black/[0.05] flex items-center gap-2 text-xs font-mono text-[#487570]">
                <Cpu className="w-3.5 h-3.5" />
                <span>Production Standard Architecture</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

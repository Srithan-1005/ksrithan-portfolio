import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Database,
  Layers,
  Sparkles,
  CheckCircle2,
  Code2,
  Activity,
  ArrowRight,
  Shield,
  Zap,
} from 'lucide-react';

export const EngineeringHUD = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'algorithms' | 'terminal'>('architecture');
  const [activeNode, setActiveNode] = useState<number>(0);

  // Architecture Pipeline Nodes
  const architectureNodes = [
    {
      id: "client",
      title: "Client & UI Layer",
      tech: "React 18 • TypeScript • Tailwind",
      icon: <Layers className="w-5 h-5 text-[#A1C5C1]" />,
      summary: "High-precision responsive component architecture",
      details: [
        "Component-driven design with strict TypeScript contracts",
        "Sub-100ms first input delay & optimized re-renders",
        "Accessible ARIA ergonomics and fluid motion physics"
      ],
      metric: "98% Lighthouse Score"
    },
    {
      id: "api",
      title: "API Gateway & Security",
      tech: "Node.js • Express • FastAPI",
      icon: <Shield className="w-5 h-5 text-blue-400" />,
      summary: "Role-based authentication & route orchestration",
      details: [
        "Stateless JWT auth with refresh rotation & RBAC middleware",
        "Input validation schemas & rate-limiting protection",
        "RESTful contracts serving sub-150ms payload responses"
      ],
      metric: "<150ms Response Latency"
    },
    {
      id: "rag",
      title: "RAG & Vector Retrieval",
      tech: "LangChain • ChromaDB • Embeddings",
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      summary: "Domain-grounded semantic knowledge retrieval",
      details: [
        "Intelligent document chunking with metadata filtering",
        "Cosine similarity search over high-dimensional vector space",
        "Hallucination mitigation via context verification loops"
      ],
      metric: "Zero-Hallucination Pipeline"
    },
    {
      id: "llm",
      title: "LLM Agentic Engine",
      tech: "OpenAI API • Structured JSON",
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      summary: "Task planning, tool-calling & response streaming",
      details: [
        "Function calling with strict JSON schema outputs",
        "Multi-turn context retention & dynamic token streaming",
        "Graceful fallback handling for non-deterministic model states"
      ],
      metric: "Streaming Output UX"
    },
    {
      id: "storage",
      title: "Persistence & Storage",
      tech: "PostgreSQL • MongoDB • Supabase",
      icon: <Database className="w-5 h-5 text-purple-400" />,
      summary: "ACID transactions & scalable document storage",
      details: [
        "Indexed relational schemas for user accounts and logs",
        "Distributed document collections for dynamic catalogs",
        "Automated backup snapshots and connection pooling"
      ],
      metric: "99.9% Data Integrity"
    }
  ];

  // Algorithmic Topic Breakdown
  const algorithmBreakdown = [
    { topic: "Dynamic Programming", solved: 95, percentage: "21%", tag: "Memoization, Tabulation, Knapsack, LIS" },
    { topic: "Trees & Graphs", solved: 110, percentage: "24%", tag: "BFS/DFS, Dijkstra, LCA, Trie, Topological Sort" },
    { topic: "Arrays & Two Pointers", solved: 125, percentage: "28%", tag: "Sliding Window, Binary Search, Prefix Sum" },
    { topic: "Strings & Hash Maps", solved: 75, percentage: "17%", tag: "Sliding Window, Frequency Maps, KMP" },
    { topic: "Recursion & Backtracking", solved: 45, percentage: "10%", tag: "Permutations, Combinations, N-Queens" }
  ];

  return (
    <section className="py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#09090B] text-white border-y border-white/10 relative overflow-hidden dark-canvas-grid">
      {/* Background radial glows */}
      <div className="absolute top-[10%] left-[20%] w-[450px] h-[450px] rounded-full bg-[#3D6460]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-blue-900/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#A1C5C1] shadow-[0_0_8px_#A1C5C1]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#A1C5C1]">
                Interactive Engineering Telemetry
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Under The Hood<span className="text-[#A1C5C1]">.</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 font-light max-w-xl">
              Explore the real engineering architecture, data pipelines, and verified problem-solving rigor that powers my applications.
            </p>
          </div>

          {/* Interactive Mode Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/10 self-start md:self-end">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'architecture'
                  ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>System Blueprint</span>
            </button>

            <button
              onClick={() => setActiveTab('algorithms')}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'algorithms'
                  ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>450+ DSA Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('terminal')}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'terminal'
                  ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Console HUD</span>
            </button>
          </div>
        </div>

        {/* Tab 1: System Blueprint / Full-Stack Pipeline */}
        {activeTab === 'architecture' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Interactive Pipeline Steps / Breadcrumbs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {architectureNodes.map((node, index) => {
                const isActive = activeNode === index;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(index)}
                    className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                      isActive
                        ? 'bg-white/10 border-[#A1C5C1] shadow-[0_0_20px_rgba(161,197,193,0.15)] scale-[1.02]'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        {node.icon}
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500 uppercase">
                        STEP 0{index + 1}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-white tracking-tight">
                        {node.title}
                      </h4>
                      <p className="text-[11px] font-mono text-zinc-400 mt-0.5 truncate">
                        {node.tech}
                      </p>
                    </div>

                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#A1C5C1]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Node Detailed Inspector */}
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/90 border border-white/15 backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#A1C5C1]/15 text-[#A1C5C1] border border-[#A1C5C1]/30 text-xs font-mono font-medium">
                    {architectureNodes[activeNode].tech}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{architectureNodes[activeNode].metric}</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {architectureNodes[activeNode].title}
                </h3>

                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  {architectureNodes[activeNode].summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  {architectureNodes[activeNode].details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Zap className="w-3.5 h-3.5 text-[#A1C5C1] mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Schematic Live Terminal Code Window */}
              <div className="lg:col-span-5 rounded-2xl bg-black/80 border border-white/10 p-5 font-mono text-xs overflow-hidden">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 text-zinc-500">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[10px]">architecture_spec.json</span>
                </div>

                <pre className="text-zinc-300 leading-relaxed text-[11px] overflow-x-auto">
{`{
  "layer": "${architectureNodes[activeNode].id}",
  "technology": "${architectureNodes[activeNode].tech}",
  "status": "production_verified",
  "concurrency": "scalable",
  "integration": [
    "CraveDash AI Delivery",
    "MedQuery Report Engine",
    "Campus Pilot RBAC"
  ]
}`}
                </pre>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>LATENCY // ZERO_BLOCK</span>
                  <span className="text-[#A1C5C1]">PASS 100%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 2: 450+ DSA Problem Solving Matrix */}
        {activeTab === 'algorithms' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left Breakdown Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-mono text-zinc-400">
                <span>CORE ALGORITHMIC PATTERNS</span>
                <span>450+ PROBLEMS SOLVED</span>
              </div>

              {algorithmBreakdown.map((item) => (
                <div
                  key={item.topic}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-[#A1C5C1]" />
                      <span className="font-semibold text-sm text-white tracking-tight">
                        {item.topic}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#A1C5C1] font-bold">
                      {item.solved} Solved ({item.percentage})
                    </span>
                  </div>

                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
                    <div
                      className="bg-gradient-to-r from-[#5F928C] to-[#A1C5C1] h-full rounded-full"
                      style={{ width: item.percentage }}
                    />
                  </div>

                  <span className="text-[11px] font-mono text-zinc-400 truncate">
                    Focus: {item.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Right Competitive Profile Overview */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-zinc-900/90 border border-white/15 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 block mb-2">
                  Competitive Programming Focus
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  Computational Intuition
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed font-light mb-6">
                  Algorithmic discipline practiced across LeetCode, CodeChef, and HackerRank. Deep focus on time/space tradeoffs, optimal graph models, and scalable complexity.
                </p>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs mb-6">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-zinc-500 text-[10px] block">TOTAL PROBLEMS</span>
                    <span className="text-xl font-bold text-white mt-1 block">450+</span>
                    <span className="text-[10px] text-emerald-400">Verified Solutions</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-zinc-500 text-[10px] block">PLATFORMS</span>
                    <span className="text-xl font-bold text-white mt-1 block">3 Active</span>
                    <span className="text-[10px] text-zinc-400">LeetCode • CodeChef</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href="https://leetcode.com/u/Srithan_kontham/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1C5C1] hover:underline"
                >
                  <span>Open LeetCode Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <span className="text-[11px] font-mono text-zinc-400">CVR CSE '27</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 3: Interactive Console HUD */}
        {activeTab === 'terminal' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-zinc-950 border border-white/15 p-6 sm:p-8 font-mono shadow-2xl backdrop-blur-xl"
          >
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-zinc-300 font-semibold">srithan@workstation: ~/telemetry</span>
              </div>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                <Activity className="w-3 h-3 animate-pulse" />
                SESSION ACTIVE // 2026
              </span>
            </div>

            {/* Terminal Body */}
            <div className="space-y-4 text-xs leading-relaxed text-zinc-300">
              <div>
                <span className="text-emerald-400">$</span> <span className="text-white font-semibold">whoami</span>
                <p className="text-zinc-400 mt-1 pl-4">
                  K. Srithan (Srithan Kontham) — Full-Stack Engineer & AI Developer. Computer Science undergraduate at CVR College of Engineering (CGPA: 8.35).
                </p>
              </div>

              <div>
                <span className="text-emerald-400">$</span> <span className="text-white font-semibold">cat featured_systems.log</span>
                <div className="text-zinc-400 mt-1 pl-4 space-y-1">
                  <p>• <span className="text-white font-medium">CraveDash:</span> AI-Powered Food Delivery Platform (React • Node • Express • LLM RAG) [LIVE]</p>
                  <p>• <span className="text-white font-medium">MedQuery AI:</span> Multilingual Medical Report Analyzer & Clinical Chatbot (Python • FastAPI • Vector DB)</p>
                  <p>• <span className="text-white font-medium">Campus Pilot:</span> Smart Campus Analytics & Predictive Attendance Engine (PostgreSQL • RBAC)</p>
                  <p>• <span className="text-white font-medium">Pixella AI:</span> ATS Resume Parsing & Semantic Job Recommendation Engine</p>
                </div>
              </div>

              <div>
                <span className="text-emerald-400">$</span> <span className="text-white font-semibold">curl -s https://srithan.dev/metrics | jq</span>
                <pre className="text-[#A1C5C1] mt-1 pl-4 text-[11px] overflow-x-auto">
{`{
  "dsa_solved": 450,
  "platforms": ["LeetCode", "CodeChef", "HackerRank"],
  "b_tech_cgpa": 8.35,
  "graduation_year": 2027,
  "target_roles": ["Full-Stack Engineer Intern", "Frontend Engineer", "AI/ML Engineer"],
  "availability": "Immediate / Relocation Ready",
  "contact": "konthamsrithan@gmail.com"
}`}
                </pre>
              </div>
            </div>

            {/* Terminal Prompt Footer */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs">
              <span className="text-emerald-400">➜</span>
              <span className="text-[#A1C5C1]">~</span>
              <span className="text-zinc-500">Ready for high-impact engineering challenges.</span>
              <span className="w-2 h-4 bg-[#A1C5C1] animate-pulse ml-1" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

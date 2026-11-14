import { motion } from 'framer-motion';
import { certifications } from '../data/credentials';
import { ArrowUpRight, Award, CheckCircle2, Code2, Trophy } from 'lucide-react';

export const Highlights = () => {
  return (
    <section
      id="highlights"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-black/[0.08] bg-[#F7F6F2] paper-grain relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            01 // Verified Achievements
          </span>
        </div>

        {/* Big Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-8">
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-zinc-950 uppercase leading-none">
              450<span className="text-[#5F928C]">.</span>
            </h2>
            <p className="mt-4 text-xl sm:text-2xl font-light text-zinc-800 leading-snug">
              Algorithmic challenges conquered across LeetCode, CodeChef & HackerRank with rigorous time and space complexity optimization.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end gap-4 lg:pt-4">
            <p className="text-sm text-zinc-600 leading-relaxed font-normal">
              Consistent practice in fundamental computer science problem-solving: recursion, binary trees, dynamic programming, graph traversal, and two-pointer arrays.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://leetcode.com/u/Srithan_kontham/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/10 hover:border-black/30 text-xs font-mono text-zinc-800 transition-colors shadow-2xs"
              >
                <Code2 className="w-3.5 h-3.5 text-amber-600" />
                <span>LeetCode Profile</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>

              <a
                href="https://www.codechef.com/users/elect_camel_09"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/10 hover:border-black/30 text-xs font-mono text-zinc-800 transition-colors shadow-2xs"
              >
                <Trophy className="w-3.5 h-3.5 text-orange-500" />
                <span>CodeChef</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>

              <a
                href="https://www.hackerrank.com/profile/konthamsrithan"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/10 hover:border-black/30 text-xs font-mono text-zinc-800 transition-colors shadow-2xs"
              >
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                <span>HackerRank</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Certifications & Formal Credentials Table */}
        <div className="mt-16">
          <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Verified Certifications & Specializations
            </span>
            <span className="font-mono text-xs text-zinc-400">
              Credential Verification
            </span>
          </div>

          <div className="divide-y divide-black/[0.08]">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-black/[0.02] px-3 -mx-3 rounded-lg transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-700 transition-colors">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal text-zinc-900 group-hover:text-zinc-950 transition-colors">
                      {cert.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-xs font-medium text-zinc-500">
                        {cert.issuer}
                      </span>
                      <span className="text-zinc-300">•</span>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-mono text-zinc-600 bg-black/[0.04] px-2 py-0.5 rounded"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start md:self-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3ECE9] text-[#2A4542] text-[11px] font-mono tracking-wider uppercase font-medium border border-[#A1C5C1]/40">
                    <CheckCircle2 className="w-3 h-3 text-[#487570]" />
                    <span>VERIFIED</span>
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Academic Honor Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-black/[0.02] px-3 -mx-3 rounded-lg transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-700 transition-colors">
                  04
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-normal text-zinc-900 group-hover:text-zinc-950 transition-colors">
                    Academic Merit & Continuous Excellence
                  </h3>
                  <p className="text-xs text-zinc-500 mt-2 font-mono">
                    CVR College of Engg (8.35 CGPA) • Narayana Junior College (95.5%) • Tejaswi (10.0 GPA)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start md:self-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-[11px] font-mono tracking-wider uppercase font-medium border border-amber-200">
                  <Award className="w-3 h-3 text-amber-600" />
                  <span>MERIT DISTINCTION</span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

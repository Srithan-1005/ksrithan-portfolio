import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github, Linkedin, Code2 } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#hero", num: "01" },
    { label: "Achievements & Metrics", href: "#highlights", num: "02" },
    { label: "Featured Projects", href: "#projects", num: "03" },
    { label: "Technical Skills", href: "#skills", num: "04" },
    { label: "Education & Journey", href: "#journey", num: "05" },
    { label: "AI & Engineering Focus", href: "#ai-focus", num: "06" },
    { label: "Contact & Connect", href: "#contact", num: "07" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Header Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 sm:px-10 lg:px-16 py-5 flex items-center justify-between ${
          scrolled
            ? 'bg-paper/85 backdrop-blur-md border-b border-black/[0.06] py-3.5 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        {/* Brand Monogram & Status */}
        <a
          href="#hero"
          className="group flex items-center gap-3.5 focus:outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-zinc-900 text-paper flex items-center justify-center font-bold text-sm tracking-wider transition-transform duration-300 group-hover:scale-105 group-hover:bg-zinc-800 shadow-sm">
            KS
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-zinc-900 leading-none">
              K. Srithan
            </span>
            <span className="text-[11px] font-mono tracking-wider text-zinc-500 uppercase mt-0.5 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for Internships
            </span>
          </div>
        </a>

        {/* Action button & Menu Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 bg-white/70 hover:bg-white text-xs font-medium tracking-wide text-zinc-800 transition-all duration-200 hover:shadow-sm backdrop-blur-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>

          {/* Floating Glassmorphic Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
            className="w-11 h-11 rounded-full border border-black/10 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] flex items-center justify-center text-zinc-900 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Slide-over Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#F7F6F2] border-l border-black/10 shadow-2xl flex flex-col justify-between p-8 sm:p-10 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-black/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                    Navigation
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-full border border-black/10 bg-white flex items-center justify-center text-zinc-700 hover:bg-zinc-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="my-8 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="group flex items-baseline justify-between text-left py-2.5 border-b border-black/[0.04] hover:border-black/20 transition-all"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-zinc-400 group-hover:text-[#5F928C] transition-colors">
                        {link.num}
                      </span>
                      <span className="text-xl sm:text-2xl font-light tracking-tight text-zinc-800 group-hover:text-zinc-950 group-hover:translate-x-1 transition-all">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </button>
                ))}
              </nav>

              {/* Drawer Footer Actions & Socials */}
              <div className="pt-6 border-t border-black/10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <a
                    href="mailto:konthamsrithan@gmail.com"
                    className="flex-1 py-3 px-5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-widest text-center transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A1C5C1]" />
                  </a>
                  <a
                    href="https://github.com/Srithan-1005"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full border border-black/10 bg-white hover:bg-zinc-100 text-zinc-800 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/srithankontham"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full border border-black/10 bg-white hover:bg-zinc-100 text-zinc-800 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://leetcode.com/u/Srithan_kontham/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full border border-black/10 bg-white hover:bg-zinc-100 text-zinc-800 transition-colors"
                    aria-label="LeetCode"
                  >
                    <Code2 className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>HYDERABAD, INDIA</span>
                  <span>UTC+05:30</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

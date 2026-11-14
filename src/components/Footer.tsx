import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 sm:px-10 lg:px-16 border-t border-black/[0.08] bg-[#F4F3EF] text-zinc-600">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono">
        {/* Left: Identity & Year */}
        <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-semibold text-zinc-900 tracking-wider">
            K. SRITHAN
          </span>
          <span className="hidden sm:inline text-zinc-300">•</span>
          <span className="text-zinc-500">
            ENGINEERED WITH REACT, TYPESCRIPT & TAILWIND CSS
          </span>
        </div>

        {/* Right: Back to Top */}
        <div className="flex items-center gap-4">
          <span className="text-zinc-400">© 2026 ALL RIGHTS RESERVED</span>
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-9 h-9 rounded-full border border-black/10 bg-white hover:bg-zinc-100 text-zinc-800 flex items-center justify-center transition-transform hover:-translate-y-0.5 active:translate-y-0 shadow-2xs"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

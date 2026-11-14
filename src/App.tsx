import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { AIPhilosophy } from './components/AIPhilosophy';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';

export function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-zinc-900 selection:bg-[#A1C5C1]/40 selection:text-zinc-950 font-sans relative">
      {/* Custom Trailing Mouse Cursor */}
      <Cursor />

      {/* Slide-over Navbar & Brand Trigger */}
      <Navbar />

      <main>
        {/* Main Hero Section with Srithan's Photo Card & Narrative */}
        <Hero />

        {/* Interactive Scroll Expansion Reel with Srithan's Photo & Title */}
        <section className="relative w-full overflow-hidden border-y border-black/[0.08] bg-zinc-950 text-white">
          <div className="pt-10 px-6 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#A1C5C1] bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full mb-2">
              INTERACTIVE PROFILE SHOWCASE
            </span>
            <p className="text-xs font-mono text-zinc-400">
              Scroll or swipe over the canvas to interactively expand the visual profile
            </p>
          </div>
          <ScrollExpandMedia
            mediaType="image"
            mediaSrc="/srithan.jpg"
            bgImageSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
            title="SRITHAN KONTHAM"
            date="Full-Stack Engineer & AI Architect"
            scrollToExpand="Scroll to Expand Canvas"
            textBlend
          />
        </section>

        {/* 01 // Verified Achievements & DSA Milestone */}
        <Highlights />

        {/* 02 // Selected Works & Interactive Project Showcase (Dark Canvas) */}
        <Projects />

        {/* 03 // Technical Skills & Categorized Competencies (Celadon Container) */}
        <Skills />

        {/* 04 // Education & Engineering Milestones */}
        <Journey />

        {/* 05 // AI Philosophy & Architecture */}
        <AIPhilosophy />

        {/* 06 // Contact & Direct Communication */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

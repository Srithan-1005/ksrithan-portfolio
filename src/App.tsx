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

      {/* Interactive Scroll Expansion Hero using K. Srithan's Photo & Name */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/srithan.jpg"
        bgImageSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
        title="SRITHAN KONTHAM"
        date="Full-Stack Engineer & AI Architect"
        scrollToExpand="Scroll down to expand portfolio"
        textBlend
      >
        <div className="w-full -mt-10 sm:-mt-16">
          {/* Hero Section */}
          <Hero />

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
        </div>

        {/* Footer */}
        <Footer />
      </ScrollExpandMedia>
    </div>
  );
}

export default App;

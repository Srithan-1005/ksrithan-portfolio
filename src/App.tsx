import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EngineeringHUD } from './components/EngineeringHUD';
import { Highlights } from './components/Highlights';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { AIPhilosophy } from './components/AIPhilosophy';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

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

        {/* Meaningful Interactive Engineering HUD (System Blueprint • 450+ DSA Matrix • Console) */}
        <EngineeringHUD />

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

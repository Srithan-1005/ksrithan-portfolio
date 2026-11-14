import { useState } from 'react';
import { socialLinks } from '../data/credentials';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-react';

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('konthamsrithan@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    // Direct mailto trigger fallback
    const mailtoUrl = `mailto:konthamsrithan@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(
      formData.name || 'Visitor'
    )}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`;
    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#F7F6F2] paper-grain relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            06 // Initiate Contact
          </span>
        </div>

        {/* Editorial Headline with Italiana Serif */}
        <div className="mb-16 sm:mb-24">
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-zinc-950 leading-[1.05]">
            Let's build something{' '}
            <span className="font-serif italic font-normal text-[#385C58]">
              meaningful.
            </span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl font-light text-zinc-600 max-w-2xl leading-relaxed">
            I am currently open to Full-Stack, React.js, and AI engineering internship opportunities, collaborations, and ambitious projects.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:konthamsrithan@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-950 text-white font-mono text-xs uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-md group"
            >
              <span>Send an Email</span>
              <div className="w-6 h-6 rounded-full bg-[#A1C5C1] text-zinc-900 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-black/15 bg-white/80 hover:bg-white text-zinc-900 text-xs font-mono uppercase tracking-widest transition-all shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Two-Column Grid: Direct Quick Form (Left) & Verified Links Table (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quick Message Form */}
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-3xl bg-white border border-black/10 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Direct Message
              </span>
              <span className="text-[11px] font-mono text-emerald-600 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Replies within 24h
              </span>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#E3ECE9] text-[#2A4542] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900">Thank You!</h3>
                <p className="text-xs text-zinc-600 max-w-xs mx-auto">
                  Your mail client has been opened with your inquiry draft. Looking forward to speaking!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-mono text-zinc-500 hover:text-zinc-900 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter / Founder Name"
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-black/[0.02] text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-black/[0.02] text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                    Message / Opportunity
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Srithan, we’d love to discuss an internship / full-stack engineering role..."
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-black/[0.02] text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Dispatch Message</span>
                  <Send className="w-3.5 h-3.5 text-[#A1C5C1]" />
                </button>
              </form>
            )}
          </div>

          {/* Social & Coding Network Table (Right) */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between pb-3 border-b border-black/10 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Network & Direct Endpoints
              </span>
              <span className="font-mono text-xs text-zinc-400">
                Status // Live
              </span>
            </div>

            <div className="divide-y divide-black/[0.08]">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group py-4 sm:py-5 flex items-center justify-between hover:bg-black/[0.02] px-3 -mx-3 rounded-lg transition-all"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 group-hover:text-zinc-700 w-24">
                      {link.label}
                    </span>
                    <span className="text-sm sm:text-base font-normal text-zinc-800 group-hover:text-zinc-950">
                      {link.handle}
                    </span>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-[#E3ECE9] border border-[#A1C5C1]/40 flex items-center justify-between">
              <div>
                <span className="font-semibold text-xs text-[#2A4542] block">
                  Location & Availability
                </span>
                <span className="text-xs text-[#385C58]">
                  Hyderabad, India • Relocation / Remote Ready
                </span>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#487570] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

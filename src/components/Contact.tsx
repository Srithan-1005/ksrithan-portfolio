import { useState } from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../data/credentials';
import {
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Mail,
  MapPin,
  Clock,
  Linkedin,
  Github,
  Code2,
  Phone,
} from 'lucide-react';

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
    const mailtoUrl = `mailto:konthamsrithan@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(
      formData.name || 'Visitor'
    )}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`;
    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
  };

  const quickLinks = [
    {
      icon: <Mail className="w-4 h-4 text-[#A1C5C1]" />,
      label: "Email",
      value: "konthamsrithan@gmail.com",
      href: "mailto:konthamsrithan@gmail.com",
    },
    {
      icon: <Phone className="w-4 h-4 text-blue-400" />,
      label: "Phone",
      value: "+91 6281919862",
      href: "tel:+916281919862",
    },
    {
      icon: <Linkedin className="w-4 h-4 text-sky-400" />,
      label: "LinkedIn",
      value: "in/srithankontham",
      href: "https://linkedin.com/in/srithankontham",
    },
    {
      icon: <Github className="w-4 h-4 text-zinc-300" />,
      label: "GitHub",
      value: "@Srithan-1005",
      href: "https://github.com/Srithan-1005",
    },
    {
      icon: <Code2 className="w-4 h-4 text-amber-400" />,
      label: "LeetCode",
      value: "Srithan_kontham",
      href: "https://leetcode.com/u/Srithan_kontham/",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#F7F6F2] paper-grain relative overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#A1C5C1]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#C7DCD8]/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#A1C5C1]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            06 // Initiate Contact
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="mb-14 sm:mb-20">
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-zinc-950 leading-[1.05]">
            Let's build something{' '}
            <span className="font-serif italic font-normal text-[#385C58]">
              meaningful.
            </span>
          </h2>
          <p className="mt-5 text-lg sm:text-xl font-light text-zinc-600 max-w-2xl leading-relaxed">
            Open to Full-Stack, React.js, and AI engineering internships, collaborations, and ambitious product ideas. Based in Hyderabad — available for remote or relocation.
          </p>

          {/* Top-Level CTA Row */}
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
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* THREE-COLUMN GRID: Form | Quick Links | Status / Social */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Column 1: Improved Direct Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative group"
          >
            {/* Glow behind card */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-[#A1C5C1]/30 to-transparent blur-xl opacity-0 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

            <div className="relative p-7 sm:p-9 rounded-3xl bg-white border border-black/10 shadow-sm overflow-hidden">
              {/* Top decorative bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A1C5C1] via-[#5F928C] to-transparent rounded-t-3xl" />

              <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#E3ECE9] flex items-center justify-center">
                    <Send className="w-3.5 h-3.5 text-[#2A4542]" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                    Direct Message
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Replies within 24h
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#E3ECE9] text-[#2A4542] flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-7 h-7 text-[#385C58]" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">Message Drafted!</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
                    Your mail client opened with the message pre-filled. Looking forward to connecting!
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                    className="mt-2 text-xs font-mono text-zinc-400 hover:text-zinc-900 underline"
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-semibold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-semibold">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-semibold">
                      Message / Opportunity
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hello Srithan, I'd love to discuss a full-stack internship / collaboration opportunity at our company..."
                      className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#A1C5C1] focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 shadow-sm group"
                  >
                    <span>Dispatch Message</span>
                    <Send className="w-3.5 h-3.5 text-[#A1C5C1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Column 2+3: Quick Contact Links & Availability Status */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Quick Links Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group p-5 rounded-2xl bg-white border border-black/[0.08] hover:border-black/20 hover:shadow-sm transition-all flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-black/[0.03] flex items-center justify-center shrink-0 group-hover:bg-black/[0.07] transition-colors">
                    {link.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                      {link.label}
                    </span>
                    <span className="text-sm font-medium text-zinc-800 group-hover:text-zinc-950 transition-colors truncate block">
                      {link.value}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </motion.div>

            {/* Availability Status Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-white/[0.08] text-white relative overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#3D6460]/30 blur-[60px] pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                <div className="sm:col-span-2 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                      Available for Hire
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Open to Internship & Full-Time Opportunities
                  </h3>

                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    Actively seeking roles in Full-Stack Engineering, AI/ML Development, and React.js Frontend. Ready for immediate start, remote or in-person in Hyderabad.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {["Full-Stack Engineer", "React.js Frontend", "AI/ML Engineer", "Open to Relocation"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/10 border border-white/15 text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2.5 text-zinc-400">
                    <MapPin className="w-4 h-4 text-[#A1C5C1]" />
                    <span>Hyderabad, India</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-400">
                    <Clock className="w-4 h-4 text-[#A1C5C1]" />
                    <span>IST (UTC+5:30)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-400">
                    <Code2 className="w-4 h-4 text-[#A1C5C1]" />
                    <span>B.Tech CSE '27</span>
                  </div>

                  <div className="mt-2">
                    <a
                      href="mailto:konthamsrithan@gmail.com"
                      className="inline-flex items-center gap-1.5 text-[#A1C5C1] hover:underline font-mono text-[11px]"
                    >
                      <span>Start a conversation →</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* All Social Links Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-5 rounded-2xl bg-white border border-black/10"
            >
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] mb-1">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  All Profiles & Platforms
                </span>
                <span className="font-mono text-[11px] text-emerald-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>

              <div className="divide-y divide-black/[0.06]">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group py-3 flex items-center justify-between hover:bg-black/[0.015] px-2 -mx-2 rounded-lg transition-all"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 group-hover:text-zinc-700 w-20">
                        {link.label}
                      </span>
                      <span className="text-sm font-normal text-zinc-700 group-hover:text-zinc-950">
                        {link.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

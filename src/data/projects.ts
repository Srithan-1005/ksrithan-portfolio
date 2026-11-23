export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  stats?: string;
  accent: string;
  hasLivePreview: boolean;
}

export const projects: Project[] = [
  {
    id: "crave-dash",
    number: "01",
    title: "Crave Dash",
    tagline: "AI-Powered Food Delivery & Restaurant Intelligence Platform",
    category: "Full-Stack & Generative AI",
    description:
      "A modern end-to-end food delivery platform integrating intelligent recommendation engines, dual role-based dashboards (customer and restaurant partner), live order tracking, and an LLM-powered dining assistant for natural language cravings.",
    highlights: [
      "Dynamic order management pipeline with real-time lifecycle status tracking",
      "AI-driven recommendation system analyzing culinary preferences and order history",
      "LLM/RAG-assisted customer chatbot for personalized food suggestions and dietary queries",
      "Comprehensive restaurant partner analytics dashboard with sales and demand trends"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "OpenAI / LLM", "REST APIs"],
    liveUrl: "https://crave-dash-lemon.vercel.app/",
    githubUrl: "https://github.com/Srithan-1005/CraveDash",
    stats: "Production Live • Multi-Role Architecture",
    accent: "#A1C5C1",
    hasLivePreview: true
  },
  {
    id: "medquery-ai",
    number: "02",
    title: "MedQuery AI",
    tagline: "Multilingual Medical Intelligence & Report Diagnostic Assistant",
    category: "Healthcare AI & RAG",
    description:
      "A clinical intelligence platform bridging complex medical terminology and patients. Enables users to upload prescriptions, blood tests, and scan reports to receive transparent, multilingual explanations powered by RAG and medical LLM agents.",
    highlights: [
      "Multilingual natural language conversational assistant for disease guidance and triage",
      "Document processing pipeline extracting structured biomarkers from unstructured PDF reports",
      "Retrieval-Augmented Generation (RAG) referencing validated clinical knowledge bases",
      "Strict data privacy safeguards and clear non-prescriptive medical disclaimers"
    ],
    technologies: ["React.js", "Python", "FastAPI", "LangChain", "RAG", "Vector DB", "Tailwind CSS"],
    liveUrl: "https://med-query-one.vercel.app/",
    githubUrl: "https://github.com/Srithan-1005",
    stats: "Production Live • RAG Document Pipeline",
    accent: "#93C5FD",
    hasLivePreview: true
  },
  {
    id: "bharathverse",
    number: "03",
    title: "BharathVerse",
    tagline: "Immersive Cultural Discovery & Heritage Exploration Platform",
    category: "Full-Stack & Cultural Tech",
    description:
      "An immersive digital platform celebrating India's rich cultural tapestry — exploring diverse traditions, heritage sites, folk arts, classical music, cuisine, and regional stories through an engaging, interactive interface.",
    highlights: [
      "Rich multi-regional content curating India's diverse cultural and historical heritage",
      "Interactive discovery interface with filterable regional culture categories",
      "Responsive design optimized for immersive storytelling and visual content",
      "Modular content architecture enabling scalable addition of regional features"
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Responsive Design"],
    liveUrl: "https://bharathverse.vercel.app/",
    githubUrl: "https://github.com/Srithan-1005/BharathVerse",
    stats: "Live Platform • Cultural Content Engine",
    accent: "#FB923C",
    hasLivePreview: true
  },
  {
    id: "voice-ai",
    number: "04",
    title: "Voice AI",
    tagline: "Intelligent Voice-Activated AI Conversational Interface",
    category: "AI & Speech Interfaces",
    description:
      "A cutting-edge voice AI application enabling real-time voice-to-text interaction with large language models. Leverages speech recognition and AI response streaming to create a natural, hands-free conversational experience.",
    highlights: [
      "Real-time speech recognition with low-latency audio capture and processing",
      "LLM-powered intelligent conversational responses to spoken queries",
      "Streaming AI responses for natural turn-taking dialogue experience",
      "Clean minimalist UI focused on voice-first interaction ergonomics"
    ],
    technologies: ["React.js", "JavaScript", "Web Speech API", "OpenAI API", "Node.js", "Tailwind CSS"],
    liveUrl: "https://voice-ai-mu.vercel.app/",
    githubUrl: "https://github.com/Srithan-1005/voice-ai",
    stats: "Voice-First • Real-Time LLM",
    accent: "#A78BFA",
    hasLivePreview: true
  },
  {
    id: "campus-pilot",
    number: "05",
    title: "Campus Pilot",
    tagline: "AI-Driven Smart Campus Management & Academic Analytics System",
    category: "EdTech & Enterprise SaaS",
    description:
      "An intelligent institutional operating system uniting students, faculty, and administrative leadership with predictive academic analytics, automated attendance insights, and natural language schedule querying.",
    highlights: [
      "Granular Role-Based Access Control (RBAC) across Students, Professors, and Administration",
      "Predictive analytics identifying students at academic or attendance risk before cutoff dates",
      "Conversational NLP interface enabling instant timetable, grade, and event queries",
      "Real-time institutional performance metrics and attendance audit reports"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    githubUrl: "https://github.com/Srithan-1005",
    stats: "Enterprise RBAC • Predictive Analytics",
    accent: "#C4B5FD",
    hasLivePreview: false
  },
  {
    id: "pixella-ai",
    number: "06",
    title: "Pixella AI",
    tagline: "AI Resume Analyzer & Intelligent Job Matching Engine",
    category: "Career Tech & NLP",
    description:
      "A career intelligence solution designed to eliminate applicant tracking system (ATS) blindspots by benchmarking resumes against target roles, extracting skill taxonomies, and delivering actionable optimization feedback.",
    highlights: [
      "Deep semantic parsing extracting tech stacks, domain experience, and quantifiable impacts",
      "ATS score calculation with specific keyword suggestions and section formatting feedback",
      "Intelligent job recommendation engine mapping candidate skill sets to open industry profiles",
      "Modular interview preparation prompts tailored to extracted candidate strengths"
    ],
    technologies: ["React.js", "JavaScript", "Python", "NLP", "REST APIs", "Tailwind CSS"],
    githubUrl: "https://github.com/Srithan-1005",
    stats: "ATS Benchmarking • Semantic Matching",
    accent: "#FDE047",
    hasLivePreview: false
  },
  {
    id: "food-munch",
    number: "07",
    title: "Food Munch",
    tagline: "High-Performance Interactive Culinary Showcase",
    category: "Frontend Engineering",
    description:
      "A fast, responsive restaurant discovery platform showcasing signature menus, special offers, and interactive culinary experiences with fluid mobile-first ergonomics.",
    highlights: [
      "Interactive dish categorization and curated dietary filter mechanisms",
      "Optimized asset loading and mobile-responsive layout design",
      "Smooth micro-interactions highlighting seasonal offers and chef specials"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
    liveUrl: "https://restaurant-management-sable.vercel.app/",
    githubUrl: "https://github.com/Srithan-1005",
    stats: "Live Showcase • 100% Responsive",
    accent: "#FCA5A5",
    hasLivePreview: true
  },
  {
    id: "paisa-ai",
    number: "08",
    title: "Paisa AI",
    tagline: "AI-Powered Personal Finance & Expense Intelligence Platform",
    category: "FinTech & Generative AI",
    description:
      "PaisaPulse is an intelligent personal finance copilot built for software engineers, salaried professionals, and freelancers. It unifies multi-bank accounts, tracks daily burn rates, detects subscriptions, and provides a mathematically grounded AI financial advisor — with zero hallucinations and complete data privacy.",
    highlights: [
      "Daily Money Intelligence: converts monthly income into daily benchmarks with 'Safe-to-Spend Today' calculations",
      "Paisa AI Copilot answers affordability questions using deterministic arithmetic and verified data — no hallucinations",
      "Double-counting elimination reconciles internal transfers, credit card payments, and refunds accurately",
      "RBI Account Aggregator gateway simulation with HDFC, ICICI, SBI, Axis bank CSV parsing and deduplication",
      "Financial Scenario Simulator: What-If sliders for salary hikes, subscriptions, job-loss runway planning",
      "DPDP & privacy-first: client-side data sovereignty with 1-click permanent data erasure"
    ],
    technologies: ["Next.js 14", "TypeScript", "React 18", "Tailwind CSS", "Recharts", "Lucide React", "date-fns"],
    githubUrl: "https://github.com/Srithan-1005/Paisa-AI",
    stats: "FinTech AI • Privacy-First Architecture",
    accent: "#4ADE80",
    hasLivePreview: false
  }
];

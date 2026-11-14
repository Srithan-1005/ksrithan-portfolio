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
    accent: "#A1C5C1"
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
    githubUrl: "https://github.com/Srithan-1005",
    stats: "Multilingual • RAG Document Pipeline",
    accent: "#93C5FD"
  },
  {
    id: "campus-pilot",
    number: "03",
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
    accent: "#C4B5FD"
  },
  {
    id: "pixella-ai",
    number: "04",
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
    accent: "#FDE047"
  },
  {
    id: "food-munch",
    number: "05",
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
    accent: "#FCA5A5"
  }
];

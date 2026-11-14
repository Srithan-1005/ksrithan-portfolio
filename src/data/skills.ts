export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: {
    name: string;
    level: string;
    iconName?: string;
    featured?: boolean;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    description: "Core programming languages with rigorous data structures & object-oriented discipline.",
    skills: [
      { name: "Java", level: "DSA & OOP", featured: true },
      { name: "Python", level: "AI & Backend", featured: true },
      { name: "JavaScript (ES6+)", level: "Web & Runtime", featured: true },
      { name: "TypeScript", level: "Type-Safe UI" },
      { name: "C", level: "Systems & Memory" },
      { name: "SQL", level: "Relational Queries", featured: true }
    ]
  },
  {
    id: "frontend",
    name: "Frontend",
    description: "Crafting high-precision, responsive, accessible, and fluid user interfaces.",
    skills: [
      { name: "React.js", level: "Expert Component Systems", featured: true },
      { name: "Tailwind CSS", level: "Modern Utility Styling", featured: true },
      { name: "HTML5 & Semantic Web", level: "Accessible Standards" },
      { name: "CSS3 & Animations", level: "Framer Motion & Keyframes", featured: true },
      { name: "Responsive Design", level: "Mobile-First Fluid UX", featured: true },
      { name: "State Architecture", level: "Context & Hooks", featured: true }
    ]
  },
  {
    id: "backend",
    name: "Backend & Systems",
    description: "Scalable server architectures, high-throughput REST APIs, and authentication flows.",
    skills: [
      { name: "Node.js", level: "Event-Driven Runtime", featured: true },
      { name: "Express.js", level: "REST API Framework", featured: true },
      { name: "FastAPI", level: "Python Async APIs", featured: true },
      { name: "Flask", level: "Microservices" },
      { name: "RESTful Architecture", level: "API Standards & Best Practices", featured: true },
      { name: "Auth & Security", level: "JWT, RBAC & Session Mgmt" }
    ]
  },
  {
    id: "ai-ml",
    name: "AI & Generative Systems",
    description: "Integrating frontier LLMs, context retrieval, and intelligent agentic workflows.",
    skills: [
      { name: "Large Language Models (LLMs)", level: "Prompt & Function Calling", featured: true },
      { name: "Retrieval-Augmented Gen (RAG)", level: "Contextual Knowledge Bases", featured: true },
      { name: "LangChain", level: "Pipeline Orchestration", featured: true },
      { name: "Vector Databases", level: "Embeddings & Semantic Search", featured: true },
      { name: "NLP & Document Extraction", level: "Unstructured Data Parsing" },
      { name: "Agentic AI Concepts", level: "Tool Use & Autonomous Loops" }
    ]
  },
  {
    id: "databases",
    name: "Databases & Storage",
    description: "Relational schemas, distributed document stores, and real-time backend-as-a-service.",
    skills: [
      { name: "PostgreSQL", level: "Relational Modeling", featured: true },
      { name: "MongoDB", level: "NoSQL Document Store", featured: true },
      { name: "Supabase", level: "Postgres BaaS & Realtime", featured: true },
      { name: "Firebase", level: "Firestore & Cloud Auth" },
      { name: "DBMS Fundamentals", level: "Indexing, ACID & Transactions" }
    ]
  },
  {
    id: "tools",
    name: "Tools & Discipline",
    description: "Engineering practices, version control, and development workflows.",
    skills: [
      { name: "Git & GitHub", level: "Version Control & Collaboration", featured: true },
      { name: "VS Code", level: "Primary Development IDE" },
      { name: "Postman", level: "API Testing & Documentation" },
      { name: "Vite", level: "Next-Gen Frontend Tooling" },
      { name: "Vercel", level: "Edge Deployment & CI/CD" }
    ]
  }
];

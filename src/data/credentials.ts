export interface Education {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
  details: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  skills: string[];
  verified: boolean;
}

export interface SocialLink {
  label: string;
  name: string;
  url: string;
  handle: string;
  category: "code" | "professional" | "contact";
}

export const educationList: Education[] = [
  {
    institution: "CVR College of Engineering",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 — 2027",
    score: "CGPA: 8.35 / 10.0",
    location: "Hyderabad, India",
    details: [
      "Rigorous coursework in Data Structures, Algorithms, DBMS, Operating Systems & Networks",
      "Building practical web platforms, full-stack systems, and applied AI applications",
      "Active participant in technical symposiums, hackathons, and competitive programming"
    ]
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermediate — MPC (Mathematics, Physics, Chemistry)",
    period: "2021 — 2023",
    score: "95.5%",
    location: "Hyderabad, India",
    details: [
      "Secured top academic distinction with 95.5% aggregate",
      "Strong mathematical foundation in calculus, algebra, and analytical reasoning"
    ]
  },
  {
    institution: "Tejaswi High School",
    degree: "Secondary School Certificate (SSC)",
    period: "Passed 2021",
    score: "GPA: 10.0 / 10.0",
    location: "Hanamkonda, India",
    details: [
      "Perfect 10.0 GPA across all subjects",
      "School topper in mathematics and science"
    ]
  }
];

export const certifications: Certification[] = [
  {
    title: "Full Stack Development Specialization",
    issuer: "NextWave CCBP 4.0",
    issued: "Verified Credential",
    credentialId: "NW-FS-2024",
    skills: ["Node.js", "Express.js", "REST APIs", "SQL / Databases", "Authentication"],
    verified: true
  },
  {
    title: "Frontend Engineering & Component Systems",
    issuer: "NextWave CCBP 4.0",
    issued: "Verified Credential",
    credentialId: "NW-FE-2024",
    skills: ["React.js", "Modern JavaScript", "Component Architecture", "Tailwind CSS"],
    verified: true
  },
  {
    title: "Algorithmic Problem Solving & Data Structures",
    issuer: "NextWave CCBP 4.0",
    issued: "Verified Credential",
    credentialId: "NW-DSA-2023",
    skills: ["Data Structures", "Algorithms", "Time Complexity", "Python / Java"],
    verified: true
  }
];

export const socialLinks: SocialLink[] = [
  {
    label: "EMAIL",
    name: "Email Address",
    url: "mailto:konthamsrithan@gmail.com",
    handle: "konthamsrithan@gmail.com",
    category: "contact"
  },
  {
    label: "PHONE",
    name: "Direct Phone",
    url: "tel:+916281919862",
    handle: "+91 6281919862",
    category: "contact"
  },
  {
    label: "LINKEDIN",
    name: "LinkedIn Profile",
    url: "https://linkedin.com/in/srithankontham",
    handle: "in/srithankontham",
    category: "professional"
  },
  {
    label: "GITHUB",
    name: "GitHub Repositories",
    url: "https://github.com/Srithan-1005",
    handle: "@Srithan-1005",
    category: "code"
  },
  {
    label: "LEETCODE",
    name: "LeetCode Profile",
    url: "https://leetcode.com/u/Srithan_kontham/",
    handle: "Srithan_kontham",
    category: "code"
  },
  {
    label: "CODECHEF",
    name: "CodeChef Profile",
    url: "https://www.codechef.com/users/elect_camel_09",
    handle: "elect_camel_09",
    category: "code"
  },
  {
    label: "HACKERRANK",
    name: "HackerRank Profile",
    url: "https://www.hackerrank.com/profile/konthamsrithan",
    handle: "konthamsrithan",
    category: "code"
  }
];

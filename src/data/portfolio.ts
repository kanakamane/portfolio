export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  featured: boolean;
  category: "AI & Extensions" | "Full-Stack Web";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  name: "Kanakadas Mane",
  shortName: "KM",
  role: "Software Engineer & Java Full-Stack Developer",
  location: "Bengaluru, India",
  availability: "Open to Software Engineer & Java Full-Stack roles",
  email: "kanakamane111@gmail.com",
  phone: "+91-6364793850",
  github: "https://github.com/kanakamane",
  linkedin: "https://www.linkedin.com/in/kanakadas-manegopale-6595202b9/",
  headline:
    "Building reliable, database-driven backends with Java & Spring Boot—and pairing them with clean React interfaces and Gemini-powered AI workflows.",
  summary:
    "Entry-level Software Engineer and Java Full-Stack Developer with hands-on experience developing database-driven applications using Java, Spring Boot, REST APIs, React.js, and MySQL. Skilled in object-oriented programming, API integration, SQL operations, debugging, and software testing using Postman. Familiar with MVC architecture, Git-based version control, and application development best practices.",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java 8+", "JavaScript", "C", "SQL"],
  },
  {
    category: "Backend & Architecture",
    items: [
      "Spring Boot",
      "REST APIs",
      "Servlets",
      "JSP",
      "JDBC",
      "Hibernate",
      "MVC",
      "DAO Pattern",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "JavaScript", "Axios", "Material-UI"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQL", "MongoDB"],
  },
  {
    category: "AI & Integration",
    items: ["Spring AI", "Gemini API", "REST API Integration", "Chrome Extensions"],
  },
  {
    category: "Tools & Core CS",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "IntelliJ IDEA",
      "Eclipse",
      "VS Code",
      "Apache Tomcat",
      "OOP",
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Java Full Stack Developer Intern",
    organization: "JSpiders",
    type: "Internship",
    period: "Training & Hands-on Delivery",
    location: "Bengaluru, India",
    highlights: [
      "Developed full-stack web application features using Java, Spring Boot, SQL, HTML, CSS, JavaScript, and React.js.",
      "Implemented backend functionality, REST APIs, CRUD operations, and database operations using Spring Boot, JDBC, and MySQL.",
      "Worked with MVC/DAO architecture and integrated frontend components with backend APIs.",
      "Tested REST APIs using Postman, performed application debugging, and used Git/GitHub for version control.",
    ],
    tech: ["Java", "Spring Boot", "React.js", "JDBC", "MySQL", "Postman", "Git"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "mailmind-ai",
    title: "MailMind AI",
    subtitle: "AI-Powered Email Reply Chrome Extension",
    summary:
      "An AI-powered Chrome extension that generates context-aware, automated email replies using Gemini AI backed by Spring Boot REST APIs.",
    highlights: [
      "Developed an AI-powered Chrome extension that generates automated email replies using Gemini AI.",
      "Built Spring Boot REST APIs and React.js frontend and integrated frontend/backend communication using Axios and Chrome Extension APIs.",
      "Tested REST API workflows using Postman and debugged application functionality during development.",
    ],
    tech: ["Java", "Spring Boot", "Spring AI", "REST APIs", "React.js", "JavaScript", "Axios"],
    githubUrl: "https://github.com/kanakamane",
    featured: true,
    category: "AI & Extensions",
  },
  {
    slug: "note-pilot",
    title: "Note Pilot",
    subtitle: "AI Web Content Summarizer Chrome Extension",
    summary:
      "A productivity Chrome extension that summarizes web page content using Gemini API and Spring AI, with local persistence for saved notes.",
    highlights: [
      "Developed a Chrome extension for AI-based web content summarization using Gemini API and Spring AI.",
      "Developed the frontend using React, HTML, CSS, and JavaScript with local storage functionality for saving generated notes.",
    ],
    tech: ["Spring Boot", "Spring AI", "Gemini API", "React", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/kanakamane",
    featured: true,
    category: "AI & Extensions",
  },
  {
    slug: "food-ordering-web-app",
    title: "Food Ordering Web Application",
    subtitle: "Database-Driven Full-Stack Ordering Platform",
    summary:
      "A complete multi-module food ordering platform featuring restaurant discovery, menus, session-based authentication, cart, checkout, and order tracking.",
    highlights: [
      "Developed a database-driven food ordering application with restaurant, menu, user, cart, checkout, and order management modules.",
      "Implemented CRUD operations, SQL queries, authentication, HttpSession, and MySQL database integration using Java Servlets and JDBC.",
      "Applied MVC and DAO architecture and developed cart, checkout, and order-processing workflows with persistent order storage.",
    ],
    tech: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/kanakamane",
    featured: true,
    category: "Full-Stack Web",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Atria Institute of Technology",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    period: "2022 – 2026",
    score: "CGPA: 7.36",
  },
  {
    institution: "Shree Guru Vidyapeetha",
    degree: "Pre-University Course (Science)",
    period: "2020 – 2021",
    score: "88.52%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "AI-First Software Engineering", issuer: "Infosys" },
  { title: "Prompt Engineering", issuer: "Infosys" },
  { title: "Applied Gen-AI", issuer: "Infosys" },
];

export const ACHIEVEMENTS: string[] = [
  "Solved DSA problems on LeetCode, strengthening problem-solving skills across data structures and algorithms.",
  "Continuously explore modern backend patterns, Spring AI integrations, and full-stack best practices.",
];

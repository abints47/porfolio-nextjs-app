export const socials = {
  github: "https://github.com/abints47",
  linkedin: "https://www.linkedin.com/in/abin-t-s",
  email: "mailto:abinthazhathupurakkal@gmail.com",
};

export const projects = [
  {
    title: "Blue Tide",
    description:
      "A travel and lifestyle blog centered on the ocean and coastal living — articles about beaches, island culture and marine topics, designed to inspire a sense of connection with the sea.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Prisma ORM"],
    live: "https://beach-bluetide.vercel.app",
    repo: "https://github.com/abints47/BlueTide-nextjs-app",
  },
  {
    title: "ACME Financial Dashboard",
    description:
      "A financial dashboard with a comprehensive overview of user data — income, expenses and investment performance — built server-first on Next.js.",
    tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "NextAuth.js"],
    live: "https://nextjs-dashboard-nu-eosin-n8gcrp27og.vercel.app",
    repo: "https://github.com/abints47/nextjs-dashboard",
  },
  {
    title: "Markdown Blog Starter",
    description:
      "A lightweight, high-performance template showcasing fast static site generation (SSG) using local Markdown/MDX files for content management.",
    tags: ["Next.js", "Markdown", "SSG"],
    live: "https://nextjs-blog-eight-ochre-44.vercel.app",
    repo: "",
  },
  {
    title: "Todo App",
    description:
      "A fast, responsive task manager powered by Supabase for real-time PostgreSQL synchronization and persistent data.",
    tags: ["Next.js", "TypeScript", "Shadcn UI", "Supabase"],
    live: "https://todo-do-nextjs.netlify.app",
    repo: "https://github.com/abints47/Todo--app",
  },
];

export type Skill = {
  name: string;
  /** Key resolved to an icon inside the Skills component. */
  icon: string;
  /** Displayed as a proficiency meter (0–100). */
  level: number;
};

export type SkillGroup = {
  key: "frontend" | "backend" | "tooling";
  label: string;
  title: string;
  description: string;
  featured?: boolean;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    label: "frontend",
    title: "Frontend",
    description: "Interfaces that feel fast, responsive and effortless.",
    featured: true,
    skills: [
      { name: "HTML5", icon: "html", level: 95 },
      { name: "CSS3", icon: "css", level: 92 },
      { name: "JavaScript", icon: "javascript", level: 90 },
      { name: "TypeScript", icon: "typescript", level: 85 },
      { name: "React", icon: "react", level: 90 },
      { name: "Next.js", icon: "nextjs", level: 88 },
      { name: "Tailwind CSS", icon: "tailwind", level: 92 },
      { name: "Bootstrap", icon: "bootstrap", level: 80 },
    ],
  },
  {
    key: "backend",
    label: "backend",
    title: "Backend & data",
    description: "APIs, databases and the logic behind the screen.",
    skills: [
      { name: "Node.js", icon: "node", level: 80 },
      { name: "Express", icon: "express", level: 78 },
      { name: "Prisma ORM", icon: "prisma", level: 78 },
      { name: "PostgreSQL", icon: "postgresql", level: 75 },
      { name: "Supabase", icon: "supabase", level: 80 },
      { name: "MongoDB", icon: "mongodb", level: 72 },
    ],
  },
  {
    key: "tooling",
    label: "tooling",
    title: "Tooling & practice",
    description: "The habits and tools that ship the work.",
    skills: [
      { name: "Git & GitHub", icon: "git", level: 88 },
      { name: "Responsive Design", icon: "responsive", level: 92 },
      { name: "SEO", icon: "seo", level: 80 },
      { name: "Web Performance", icon: "performance", level: 82 },
      { name: "Google Analytics", icon: "analytics", level: 75 },
    ],
  },
];

export const experience = [
  {
    period: "Nov to present",
    role: "Mern stack developer",
    company: "Knovista technologies",
    location: "Info Park",
    summary:
      "Built and maintained full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js). Developed RESTful APIs, implemented database schemas, and contributed to client-side functionality with responsive UI components.",
  },
  {
    period: "2024 — Present",
    role: "Python Next js developer",
    company: "MakTal Technologies Pvt Ltd",
    summary:
      "Building complete, full-stack web applications with Next.js — mastering front-end UI and back-end logic in a single framework, with a focus on server-side rendering, API routing and performance optimization.",
  },
  {
    period: "Feb 2025",
    role: "Full Stack Web Development Certification",
    company: "Udemy",
    summary:
      "Built and deployed end-to-end web applications using HTML, CSS, React.js and backend frameworks, gaining hands-on exposure to client-server interaction, REST API integration, and deployment workflows. Worked with SQL and NoSQL databases (MySQL, MongoDB) to design schemas and manage data persistence, while practicing systematic debugging across the full stack.",
  },
];


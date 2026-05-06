export type ProjectFilter = "All" | "React" | "JS" | "UI";

export type ProjectCategory = "React App" | "JavaScript Project" | "UI Practice";

export type Project = {
  title: string;
  url: string;
  category: ProjectCategory;
  filter: Exclude<ProjectFilter, "All">;
  description: string;
  focus: string;
  tech: string[];
  accent: string;
};

type ProjectSeed = Omit<Project, "description">;

export const profile = {
  name: "Muhammad Zeeshan Khizer",
  initials: "MZK",
  role: "Frontend / Full Stack Developer",
  focus: "React, JavaScript, Modern Web Development",
  email: "realzeeshandev@gmail.com",
  github: "https://github.com/realzeeshandev",
  linkedin: "https://www.linkedin.com/in/muhammad-zeeshan-khizer/",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export const filters: ProjectFilter[] = ["All", "React", "JS", "UI"];

function generateProjectDescription(category: ProjectCategory, focus: string) {
  if (category === "React App") {
    return `A production-style React build focused on ${focus}, clean component thinking, responsive behavior, and deploy-ready polish.`;
  }

  if (category === "JavaScript Project") {
    return `A focused JavaScript project for ${focus}, demonstrating practical logic, state changes, and interaction details.`;
  }

  return `A responsive UI practice build exploring ${focus}, layout rhythm, visual hierarchy, and front-end execution quality.`;
}

const projectSeeds: ProjectSeed[] = [
  {
    title: "Practice Studio",
    url: "https://practice-gkzg.vercel.app",
    category: "React App",
    filter: "React",
    focus: "reusable interfaces and modern React fundamentals",
    tech: ["React", "Vite", "Responsive UI"],
    accent: "from-cyan-400/30 via-blue-500/20 to-violet-600/30",
  },
  {
    title: "TaskFlow App",
    url: "https://taskapp-tawny.vercel.app",
    category: "React App",
    filter: "React",
    focus: "task management, user flows, and state-driven UI",
    tech: ["React", "State", "Vercel"],
    accent: "from-emerald-400/30 via-teal-500/20 to-cyan-600/30",
  },
  {
    title: "News Pulse",
    url: "https://news-red-seven.vercel.app",
    category: "React App",
    filter: "React",
    focus: "content discovery, news layouts, and fast browsing",
    tech: ["React", "API UI", "Vite"],
    accent: "from-rose-400/30 via-red-500/20 to-orange-500/30",
  },
  {
    title: "Counter Lab",
    url: "https://counter-three-black.vercel.app",
    category: "JavaScript Project",
    filter: "JS",
    focus: "core state updates, event handling, and UI feedback",
    tech: ["JavaScript", "Logic", "UI"],
    accent: "from-amber-300/30 via-yellow-500/20 to-orange-600/30",
  },
  {
    title: "Office Landing",
    url: "https://realzeeshandev.github.io/office/",
    category: "UI Practice",
    filter: "UI",
    focus: "business landing page structure and polished section flow",
    tech: ["HTML", "CSS", "Layout"],
    accent: "from-sky-400/30 via-indigo-500/20 to-fuchsia-600/30",
  },
  {
    title: "Creative Interface A",
    url: "https://realzeeshandev.github.io/a/",
    category: "UI Practice",
    filter: "UI",
    focus: "creative composition, spacing, and responsive presentation",
    tech: ["HTML", "CSS", "Design"],
    accent: "from-fuchsia-400/30 via-purple-500/20 to-violet-600/30",
  },
  {
    title: "Component Layout C",
    url: "https://realzeeshandev.github.io/c/",
    category: "UI Practice",
    filter: "UI",
    focus: "component layout practice and visual consistency",
    tech: ["HTML", "CSS", "Responsive"],
    accent: "from-lime-300/30 via-green-500/20 to-emerald-600/30",
  },
  {
    title: "Interface System D",
    url: "https://realzeeshandev.github.io/d/",
    category: "UI Practice",
    filter: "UI",
    focus: "section systems, contrast, and structured page design",
    tech: ["HTML", "CSS", "UI"],
    accent: "from-blue-400/30 via-slate-500/20 to-cyan-600/30",
  },
  {
    title: "Daily Build 05",
    url: "https://realzeeshandev.github.io/today5/",
    category: "UI Practice",
    filter: "UI",
    focus: "daily UI iteration and rapid visual improvement",
    tech: ["HTML", "CSS", "Practice"],
    accent: "from-violet-400/30 via-indigo-500/20 to-blue-600/30",
  },
  {
    title: "Daily Build 04",
    url: "https://realzeeshandev.github.io/today4/",
    category: "UI Practice",
    filter: "UI",
    focus: "responsive styling, spacing systems, and clean execution",
    tech: ["HTML", "CSS", "Practice"],
    accent: "from-teal-300/30 via-cyan-500/20 to-blue-600/30",
  },
  {
    title: "Daily Build 03",
    url: "https://realzeeshandev.github.io/today.3/",
    category: "UI Practice",
    filter: "UI",
    focus: "front-end repetition, layout confidence, and polish",
    tech: ["HTML", "CSS", "Practice"],
    accent: "from-pink-400/30 via-rose-500/20 to-orange-500/30",
  },
  {
    title: "Daily Build 01",
    url: "https://realzeeshandev.github.io/today/",
    category: "UI Practice",
    filter: "UI",
    focus: "clean landing-page sections and mobile-first layout",
    tech: ["HTML", "CSS", "Mobile"],
    accent: "from-indigo-400/30 via-violet-500/20 to-purple-600/30",
  },
  {
    title: "Interactive Idea III",
    url: "https://realzeeshandev.github.io/iii/",
    category: "JavaScript Project",
    filter: "JS",
    focus: "interactive behavior and lightweight browser logic",
    tech: ["JavaScript", "HTML", "CSS"],
    accent: "from-cyan-300/30 via-sky-500/20 to-blue-600/30",
  },
  {
    title: "Responsive Refresh",
    url: "https://realzeeshandev.github.io/rrr/",
    category: "UI Practice",
    filter: "UI",
    focus: "responsive refinement, visual balance, and page rhythm",
    tech: ["HTML", "CSS", "Responsive"],
    accent: "from-orange-300/30 via-amber-500/20 to-yellow-600/30",
  },
  {
    title: "JavaScript 3.1",
    url: "https://realzeeshandev.github.io/javascript3.1/",
    category: "JavaScript Project",
    filter: "JS",
    focus: "JavaScript fundamentals, DOM patterns, and UI experiments",
    tech: ["JavaScript", "DOM", "Practice"],
    accent: "from-yellow-300/30 via-amber-500/20 to-red-500/30",
  },
];

export const projects: Project[] = projectSeeds.map((project) => ({
  ...project,
  description: generateProjectDescription(project.category, project.focus),
}));

export const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces that feel fast, responsive, and considered across devices.",
    skills: [
      { name: "React", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "HTML5", level: 94 },
      { name: "CSS / Tailwind", level: 91 },
      { name: "Responsive UI", level: 88 },
    ],
  },
  {
    title: "Backend",
    description: "Full-stack awareness for APIs, data flow, and production handoff.",
    skills: [
      { name: "Node.js", level: 72 },
      { name: "Express", level: 68 },
      { name: "REST APIs", level: 74 },
      { name: "Auth Flow", level: 66 },
      { name: "App Architecture", level: 70 },
    ],
  },
  {
    title: "Tools",
    description: "Modern delivery habits using fast tooling and clean version control.",
    skills: [
      { name: "Git / GitHub", level: 86 },
      { name: "Vercel", level: 88 },
      { name: "Vite", level: 84 },
      { name: "Framer Motion", level: 78 },
      { name: "npm Workflow", level: 82 },
    ],
  },
];

export const journey = [
  {
    year: "Foundation",
    title: "HTML, CSS, and JavaScript mastery",
    text: "Built repeated UI exercises to understand layout, browser behavior, DOM logic, and responsive implementation.",
  },
  {
    year: "React",
    title: "Component thinking and state-driven apps",
    text: "Moved from static interfaces into reusable React components, app state, routing patterns, and deployment workflows.",
  },
  {
    year: "Production",
    title: "Real projects on Vercel and GitHub Pages",
    text: "Shipped live demos that demonstrate consistency, independent learning, and the ability to publish working software.",
  },
  {
    year: "Next",
    title: "Full-stack depth and product polish",
    text: "Continuing to sharpen Node.js, APIs, animation, accessibility, and recruiter-ready product experiences.",
  },
];
// Edit this file with your real information. Later phases move this into Supabase.
export const profile = {
  name: "Muhammad Hassan",
  headline: "Full-Stack Web Developer",
  location: "Karachi, Pakistan",
  email: "hassanmamji9@gmail.com",
  github: "hassanmamji",
    photo: "/profile.png",
  summary:
    "I build web applications with PHP and Laravel, React and Node.js. Certified through the Jawan Pakistan program.",
  // photo: "/profile.png",
   phone: "+92 322 9674510", // optional, e.g. "+92 300 1234567". Leave empty to hide it from the footer.
  about:
    "I'm a passionate Full-Stack Web Developer with 2.5+ years of experience in developing modern, responsive, and dynamic web applications. Skilled in PHP, Laravel, React.js, Node.js, JavaScript, HTML, and CSS. I focus on building user-friendly solutions, writing clean code, and turning ideas into impactful digital experiences. Certified from Jawan Pakistan.",
};

// Social links. Leave a link as "" and its icon is hidden everywhere on the site.
export const social = {
  linkedin: "https://www.linkedin.com/in/hassanmamji/",
  instagram: "",
  facebook: "https://www.facebook.com/profile.php?id=100082757084361",
};



export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React.js", "JavaScript", "HTML", "CSS"] },
  { group: "Backend", items: ["PHP", "Laravel", "Node.js"] },
  { group: "Languages", items: ["TypeScript"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

// Repositories you do not want shown in the GitHub section (names, any letter case).
export const githubHidden: string[] = ["TEST", "boilerplate-", "boilerrplate"];

export type PreviewKind = "chat" | "cv" | "hospital" | "tanker" | "shifa";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  image?: string;
  category?: string;
  color?: string;
  preview?: PreviewKind;
  problem?: string;
  contribution?: string;
  features?: string[];
  challenges?: string;
  solutions?: string;
  github?: string;
  live?: string;
};

// Only fields you fill in are shown on the site.
// An empty "" for live or github simply hides that button.
export const projects: Project[] = [
  {
    slug: "chat-app",
    title: "CHAT-APP",
    category: "Real-Time Chat",
    color: "#DCEBFF",
    preview: "chat",
    summary:
      "Real-time chat application. Messages are sent and received instantly over WebSockets, and a bot replies to each message.",
    tech: ["React", "Node.js", "Express", "Socket.io"],
    features: ["Real-time messaging with Socket.io", "Bot replies to every message", "Send with the Enter key"],
    github: "https://github.com/hassanmamji/CHAT-APP",
    live: "",
  },
  {
    slug: "tankertrust",
    title: "TankerTrust",
    category: "Management System",
    preview: "tanker",
    summary: "Water supply management app with a dashboard, companies and subscriptions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    features: ["Dashboard", "Companies", "Subscriptions", "Login and signup"],
    live: "",
    github: "",
  },
  {
    slug: "cv-analyzer",
    title: "CV-Analyzer",
    category: "AI Resume Review",
    preview: "cv",
    summary: "Upload a PDF resume and get a score, strengths, weaknesses and improvements. Built with Laravel.",
    tech: ["Laravel", "PHP", "Blade"],
    github: "https://github.com/hassanmamji/CV-Analyzer",
    live: "",
  },
  {
    slug: "hospital-management",
    title: "Hospital Management",
    category: "Healthcare",
    preview: "hospital",
    summary:
      "Hospital admin system with departments, doctors, patients, appointments, prescriptions, billing and medicines. Built with Laravel.",
    tech: ["Laravel", "PHP", "Blade", "Tailwind CSS"],
    github: "https://github.com/hassanmamji/hospital-management",
    live: "",
  },
  {
    slug: "shifalink",
    title: "ShifaLink",
    category: "SaaS Backoffice · In Progress",
    color: "#0E3B30",
    preview: "shifa",
    summary:
      "Backoffice platform for managing pharmacies, clinics and distributors, with subscriptions, plans, roles and permissions, notices and an audit log.",
    tech: [],
    features: ["Tenants and subscriptions", "Plans and billing overview", "Roles and permissions", "Notices", "Audit log"],
    github: "",
    live: "",
  },
];
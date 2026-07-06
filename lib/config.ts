/**
 * ============================================================================
 * SITE CONFIG — this is the ONLY file you need to edit to update content.
 * Layout and styling live in components/; data lives here.
 * ============================================================================
 */

export const site = {
  name: "Mathew Thomas",
  role: "Software Engineer — Backend & Distributed Systems",
  tagline: "I build backend systems that stay fast under load and honest under failure.",
  pitch:
    "From an MFA platform serving 100,000+ users to a C-and-Go observability suite, I care about the unglamorous parts — latency, reliability, and clean failure modes.",
  bio: [
    "I'm a backend engineer and final-year Computer Science student at Christ University, Bangalore, drawn to the layer of software where correctness actually matters: authentication, orchestration, and observability.",
    "Most recently at eMudhra, I built and hardened a multi-factor authentication system serving 100,000+ enterprise users in Java and Spring Boot — cutting authentication failures by 83% along the way.",
    "Outside of work, I build systems tooling: a containerized pentest-automation platform that cut scan times 80%, and a distributed monitoring suite with a C metrics daemon and a Go API.",
  ],

  // ⚠️ TODO: set your real GitHub username — repos + heatmap read from it.
  githubUsername: "M-Chethipuzha",

  email: "mathew.t.chethipuzha@gmail.com",
  location: "Bangalore, India · IST",
  availability: "Open to opportunities", // shown as the 🟢 hero badge
  resumeUrl: "/Mathew-Thomas-Resume.pdf", // drop your PDF into /public

  socials: [
    // ⚠️ TODO: replace placeholder URLs with your real profiles.
    { label: "GitHub", url: "https://github.com/M-Chethipuzha" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mathewchethipuzha" },
    { label: "Twitter", url: "https://x.com/your-handle" },
  ],
} as const;

/** Compact stats row shown in the About section. */
export const highlights = [
  { value: "3", label: "engineering internships" },
  { value: "100K+", label: "users served by systems I built" },
  { value: "80%", label: "scan-time cut via async orchestration" },
  { value: "83%", label: "drop in auth failures I shipped" },
] as const;

/** Grouped skill chips for the Skills section. */
export const skills = [
  {
    group: "Languages",
    items: ["Go", "Python", "C", "C++", "Java", "C#", "JavaScript", "TypeScript", "SQL", "Bash"],
  },
  {
    group: "Backend & Frameworks",
    items: ["Node.js", "Spring Boot", "Flask", "React", "Angular", "REST APIs", "Auth / MFA", "Concurrent services"],
  },
  {
    group: "DevOps & Tooling",
    items: ["Docker", "GitHub Actions", "Ansible", "Linux (Ubuntu, Kali)", "Container deployment", "Wireshark"],
  },
  {
    group: "Databases & Observability",
    items: ["PostgreSQL", "MySQL", "SQLite", "Schema design & migration", "Structured logging", "Time-series metrics"],
  },
] as const;

export type FeaturedProject = {
  title: string;
  description: string;
  tech: string[];
  emoji: string;
  liveUrl?: string;
  repoUrl?: string;
};

/** Hand-picked projects — rendered before the live GitHub cards. */
export const featuredProjects: FeaturedProject[] = [
  {
    title: "PenTest Automation Framework",
    emoji: "🛡️",
    description:
      "Containerized security-scanning platform orchestrating 10+ Dockerized tools with async job coordination. Re-architected the orchestration and parser layer to cut scan time 80% (12–15 min → 2–3 min) and report generation 83% (~30s → ~5s), with failure detection sustaining 30+ hours of uptime.",
    tech: ["Python", "Docker", "Async orchestration", "CI caching"],
    repoUrl: "https://github.com/your-github-username/pentest-automation",
  },
  {
    title: "Symonds — Distributed Monitoring Suite",
    emoji: "📡",
    description:
      "End-to-end observability platform: a C daemon streaming real-time metrics into a Go REST API on SQLite, handling thousands of records per minute across 8+ clusters. Schema designed for a clean PostgreSQL migration; each 5-second collection cycle costs only milliseconds of CPU.",
    tech: ["C", "Go", "SQLite", "REST", "Systems programming"],
    repoUrl: "https://github.com/your-github-username/symonds",
  },
  {
    title: "RoboSpark — Enterprise Service Platform",
    emoji: "⚙️",
    description:
      "Full-stack enterprise web app (React, Node.js, MySQL) built and deployed during my internship at Inginithra. Automated the end-to-end registration pipeline — cutting processing time ~30% versus the manual workflow — and owned the auth, registration, and API-routing backend.",
    tech: ["React", "Node.js", "MySQL", "REST APIs"],
    repoUrl: "https://github.com/your-github-username/robospark",
  },
];

/** Services / "available for work" cards. */
export const services = [
  {
    title: "API & Backend Engineering",
    icon: "server",
    description:
      "Well-structured REST services in Go, Node.js, or Spring Boot — with authentication, rate limiting, and failure handling designed in from day one, not bolted on.",
  },
  {
    title: "Web App Development",
    icon: "layout",
    description:
      "Full-stack applications from schema to UI. I've shipped React + Node.js products end-to-end, including the deployment pipeline that keeps them running.",
  },
  {
    title: "Performance & Code Review",
    icon: "gauge",
    description:
      "I find the slow path and fix it — async re-architecture, build caching, and query tuning. Recent results: 80% faster scans, 83% faster report generation.",
  },
  {
    title: "Security & Auth Consulting",
    icon: "shield",
    description:
      "MFA flows, OTP edge cases, OWASP-aware reviews, and secure-by-default design — informed by hardening authentication for 100,000+ real users.",
  },
] as const;

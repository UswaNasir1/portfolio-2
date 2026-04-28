// Mock data for Uswa Nasir's Portfolio
// All data here will be moved to backend during integration phase

export const profile = {
  name: "Uswa Nasir",
  role: "Full-Stack Engineer",
  tagline: "I build resilient, human-centered software for the web.",
  location: "Remote · Available worldwide",
  yearsExperience: 5,
  shippedProjects: 32,
  happyClients: 18,
  email: "hello@uswanasir.dev",
  phone: "+1 (555) 010-2034",
  resumeUrl: "#",
  socials: {
    github: "https://github.com/uswa",
    linkedin: "https://linkedin.com/in/uswa",
    twitter: "https://twitter.com/uswa",
    dribbble: "#"
  }
};

export const aboutText = {
  paragraphs: [
    "I'm a full-stack engineer who treats craft seriously. Over the last five years I've shipped products across fintech, education, and developer tooling — moving fluently between TypeScript-heavy frontends and Python services in production.",
    "My favorite work sits where ambiguity meets engineering: turning fuzzy product ideas into systems that scale, code that reads well a year later, and interfaces that feel obvious. I write tests, I write docs, and I write small commits.",
    "Outside of work I tinker with synthesizers, read long-form essays, and over-engineer my home network in ways nobody asked for."
  ],
  values: [
    { label: "Clarity", desc: "Simple code beats clever code, every release." },
    { label: "Ownership", desc: "From the first ticket to the last metric in production." },
    { label: "Curiosity", desc: "I learn one new thing seriously every quarter." },
    { label: "Empathy", desc: "Engineering is a team sport — for users and teammates." }
  ]
};

// Skills — no ratings. Each skill carries a one-line note + lucide icon name.
export const skills = [
  {
    category: "Frontend",
    code: "~/frontend",
    blurb: "Pixel-honest interfaces that feel obvious to use.",
    items: [
      { name: "React", icon: "Atom", note: "Component-driven UIs at scale" },
      { name: "TypeScript", icon: "FileCode2", note: "Types are docs that run" },
      { name: "Next.js", icon: "Triangle", note: "SSR / RSC / Edge rendering" },
      { name: "Tailwind CSS", icon: "Wind", note: "Design systems, fast" },
      { name: "Framer Motion", icon: "Sparkles", note: "Choreographed motion" },
      { name: "Zustand", icon: "Layers", note: "State without ceremony" }
    ]
  },
  {
    category: "Backend",
    code: "~/backend",
    blurb: "APIs and services that stay quiet under load.",
    items: [
      { name: "Node.js", icon: "Hexagon", note: "Event-driven services" },
      { name: "Python", icon: "Snake", note: "FastAPI · Django · scripts" },
      { name: "PostgreSQL", icon: "Database", note: "Indexes, CTEs, joins for breakfast" },
      { name: "MongoDB", icon: "Leaf", note: "Document stores done right" },
      { name: "GraphQL", icon: "Network", note: "Schemas as contracts" },
      { name: "Redis", icon: "Zap", note: "Caches, queues, pub/sub" }
    ]
  },
  {
    category: "Cloud & DevOps",
    code: "~/cloud",
    blurb: "Reproducible infra. Boring deploys. Loud alerts.",
    items: [
      { name: "AWS", icon: "Cloud", note: "EC2 · S3 · Lambda · RDS" },
      { name: "Docker", icon: "Container", note: "Same image, every stage" },
      { name: "GitHub Actions", icon: "GitBranch", note: "CI / CD pipelines" },
      { name: "Kubernetes", icon: "Boxes", note: "Orchestrating workloads" },
      { name: "Terraform", icon: "Mountain", note: "Infrastructure as code" },
      { name: "Vercel", icon: "Triangle", note: "Frontend deploys, instant" }
    ]
  },
  {
    category: "Craft",
    code: "~/craft",
    blurb: "The non-negotiables that make work last.",
    items: [
      { name: "System Design", icon: "Compass", note: "Trade-offs over trends" },
      { name: "Testing", icon: "FlaskConical", note: "Jest · Pytest · Playwright" },
      { name: "Accessibility", icon: "Accessibility", note: "WCAG-aware by default" },
      { name: "Performance", icon: "Gauge", note: "Budgets, profiling, wins" },
      { name: "Code Review", icon: "GitPullRequest", note: "Kind, specific, fast" },
      { name: "Mentoring", icon: "Users", note: "Growing teammates" }
    ]
  }
];

export const tools = [
  "VS Code", "Figma", "Linear", "Notion", "Postman", "Vercel", "Sentry", "Datadog", "Supabase", "Stripe", "Vim", "tmux"
];

export const education = [
  {
    id: "edu-1",
    school: "University of Placeholder",
    degree: "M.S. in Computer Science",
    period: "2021 — 2023",
    location: "City, Country",
    description: "Focused on distributed systems and applied machine learning. Thesis on low-latency inference for edge devices.",
    achievements: ["Dean's List · 4 semesters", "Graduate Teaching Assistant", "GPA 3.92 / 4.00"]
  },
  {
    id: "edu-2",
    school: "Placeholder Institute of Technology",
    degree: "B.S. in Software Engineering",
    period: "2017 — 2021",
    location: "City, Country",
    description: "Capstone: a peer-to-peer file system written in Rust. Active member of the ACM student chapter.",
    achievements: ["Magna Cum Laude", "Hackathon Winner · 3x", "Undergraduate Researcher"]
  },
  {
    id: "edu-3",
    school: "Placeholder Online Academy",
    degree: "Professional Certificate · Cloud Architecture",
    period: "2024",
    location: "Online",
    description: "Hands-on coursework covering AWS Well-Architected Framework, multi-region deployments, and IaC.",
    achievements: ["Top 5% of cohort"]
  }
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

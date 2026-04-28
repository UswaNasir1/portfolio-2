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

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Redux / Zustand", level: 85 }
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Python / FastAPI", level: 88 },
      { name: "PostgreSQL", level: 86 },
      { name: "MongoDB", level: 80 },
      { name: "GraphQL", level: 78 }
    ]
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS (EC2, S3, Lambda)", level: 84 },
      { name: "Docker", level: 88 },
      { name: "GitHub Actions", level: 82 },
      { name: "Kubernetes", level: 70 },
      { name: "Terraform", level: 68 }
    ]
  },
  {
    category: "Craft",
    items: [
      { name: "System Design", level: 85 },
      { name: "Testing (Jest, Pytest)", level: 90 },
      { name: "Accessibility", level: 82 },
      { name: "Performance", level: 86 }
    ]
  }
];

export const tools = [
  "VS Code", "Figma", "Linear", "Notion", "Postman", "Vercel", "Sentry", "Datadog", "Supabase", "Stripe"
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

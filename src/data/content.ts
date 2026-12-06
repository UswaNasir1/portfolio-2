export const siteConfig = {
  name: "Uswa Nasir",
  url: "https://uswanasir.com",
  title: "Uswa Nasir | Full Stack Software Engineer in Turku, Finland",
  description:
    "Full stack software engineer in Turku, Finland. TypeScript, React, Node.js and NestJS. Open to remote and on-site roles. Nearly 3 years of production experience.",
  locale: "en_US",
  email: "uswanasirofficial9@gmail.com",
  jobTitle: "Full Stack Software Engineer",
  location: {
    locality: "Turku",
    country: "Finland",
    countryCode: "FI",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/uswa-nasir",
    github: "https://github.com/UswaNasir1",
  },
  knowsAbout: [
    "TypeScript",
    "React",
    "Node.js",
    "NestJS",
    "GraphQL",
    "PostgreSQL",
    "Kubernetes",
    "AWS",
  ],
  alumniOf: [
    "University of Turku",
    "FAST National University of Computer and Emerging Sciences",
  ],
} as const;

export const navLinks = [
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  availability: "Available for new work · Turku, Finland · Remote",
  name: "Uswa Nasir",
  subtitleBefore: "Full stack software engineer building",
  subtitleHighlight: "fast, reliable",
  subtitleAfter: "web apps.",
  paragraph:
    "Nearly 3 years shipping TypeScript, React, Node.js and NestJS products. Now researching LLM coding agents at the University of Turku.",
  primaryCta: { label: "Email me", href: `mailto:${siteConfig.email}` },
  secondaryCta: { label: "See experience", href: "#experience" },
  stats: [
    { value: "~3 yrs", label: "Building production web apps." },
    { value: "30%", label: "Faster deployments I delivered." },
    {
      value: "1st place",
      label: "Bayer Challenge, Since AI Hackathon 2026.",
    },
  ],
} as const;

export const atAGlance = {
  label: "At a glance",
  heading: "Where things stand.",
  items: [
    {
      label: "Now",
      value: "MSc ICT, Software Engineering · University of Turku",
      tone: "ink" as const,
    },
    {
      label: "Researching",
      value: "LLM coding agents that resolve code review comments",
      tone: "surface" as const,
    },
    {
      label: "Previously",
      value: "Software Engineer · Zones LLC, 2023 – 2025",
      tone: "surface" as const,
    },
    {
      label: "Open to",
      value: "Remote and on-site roles",
      tone: "yellow" as const,
    },
  ],
} as const;

export const achievements = {
  number: "01",
  label: "Achievements",
  heading: "Recognition.",
  items: [
    {
      title: "1st place · 2026",
      org: "Bayer Challenge, Since AI Hackathon",
      description:
        "Built BuildLess, an AI analytics web app, with Gemini AI and Next.js. Live in production.",
      tone: "ink" as const,
      links: [
        { label: "Visit BuildLess ↗", href: "https://buildless.live" },
        {
          label: "Certificate ↗",
          href: "https://drive.google.com/file/d/10Rt3dXbd0PFzzCs1iuAOKIt6cAsU5472/view?usp=drive_link",
        },
      ],
    },
    {
      title: "3rd place · 2023",
      org: "Mobile App Development, NaSCon",
      description: "National university competition, Pakistan.",
      tone: "surface" as const,
      links: [],
    },
    {
      title: "Academic excellence",
      org: "Dean's List · University of Turku & FAST",
      description:
        "Dean's List Honors 2026 in the MSc ICT programme at the University of Turku, and Dean's List across 3 semesters during the BSc Computer Science at FAST National University.",
      tone: "surface" as const,
      links: [
        {
          label: "UTU certificate ↗",
          href: "https://drive.google.com/file/d/1CA9KdwZ8ObgWFS3cfsfGHL2e4esTD8st/view?usp=sharing",
        },
        {
          label: "FAST certificate ↗",
          href: "https://drive.google.com/file/d/1LEOogNS4-CJ2pGKLl_BwvutcS72Ed1OM/view?usp=sharing",
        },
      ],
    },
  ],
} as const;

export const skills = {
  number: "02",
  label: "Skills",
  heading: "Tech stack.",
  ticker: [
    "TypeScript",
    "React",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Kubernetes",
    "AWS",
  ],
  groups: [
    {
      title: "Frontend",
      tone: "orange" as const,
      items: ["React.js", "Next.js", "React Native", "Material UI", "Tailwind CSS"],
    },
    {
      title: "Backend & Data",
      tone: "surface" as const,
      items: [
        "Node.js",
        "NestJS",
        "Express.js",
        "GraphQL",
        "REST APIs",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
        "Ruby on Rails",
      ],
    },
    {
      title: "Cloud, DevOps & Testing",
      tone: "yellow" as const,
      items: [
        "AWS",
        "Azure",
        "Kubernetes",
        "Docker",
        "ArgoCD",
        "GitHub Actions",
        "Grafana",
        "Prometheus",
        "Sentry",
        "Jest",
        "Cypress",
      ],
    },
    {
      title: "Security & AI",
      tone: "surface" as const,
      items: [
        "OAuth",
        "Keycloak",
        "RBAC",
        "RAG",
        "OpenAI APIs",
        "Claude API",
        "Gemini AI",
      ],
    },
    {
      title: "Languages",
      tone: "surface" as const,
      items: ["TypeScript", "JavaScript", "Python", "Java", "C/C++"],
    },
    {
      title: "Spoken",
      tone: "surface" as const,
      items: ["English (Fluent, IELTS 8.0)", "Finnish (Basic)"],
    },
  ],
} as const;

export type ExperienceTone = "ink" | "yellow" | "orange" | "surface";

export const experience = {
  number: "03",
  label: "Experience",
  heading: "Experience.",
  roles: [
    {
      id: "zones-se",
      role: "Software Engineer",
      company: "Zones LLC",
      location: "Remote, US",
      period: "Jan 2024 – Jun 2025",
      metric: "30%",
      metricLabel: "faster deployments",
      tone: "ink" as ExperienceTone,
      bullets: [
        "Built end-to-end features across 4 production apps with React, TypeScript, NestJS and GraphQL.",
        "Designed shared access-control modules adopted by all 4 apps, replacing duplicated permission code.",
        "Built auth with Microsoft Identity Provider, Keycloak, OAuth and RBAC and unit-tested all APIs with Jest.",
        "Added Redis caching and Sentry, Grafana and Prometheus monitoring.",
        "Deployed to Kubernetes and Azure via ArgoCD with GitHub Actions and AWS pipelines.",
      ],
    },
    {
      id: "zones-sae",
      role: "Senior Associate Engineer",
      company: "Zones LLC",
      location: "Remote, US",
      period: "Sep – Dec 2023",
      metric: "↓",
      metricLabel: "duplicated frontend logic",
      tone: "yellow" as ExperienceTone,
      bullets: [
        "Refactored React components and API integrations for better responsiveness and less complexity.",
        "Fixed production issues and built reusable backend modules.",
      ],
    },
    {
      id: "zones-ae",
      role: "Associate Engineer",
      company: "Zones LLC",
      location: "Remote, US",
      period: "Jul – Sep 2023",
      metric: "400+",
      metricLabel: "Cypress tests across 4 apps",
      tone: "orange" as ExperienceTone,
      bullets: [
        "Built dashboards and data exports with Node.js and React.",
        "Prepared Azure Data Factory, Databricks and a RAG pipeline for an AI recommendation system.",
      ],
    },
    {
      id: "bitnine",
      role: "Backend Developer",
      company: "Bitnine Global Inc.",
      location: "Seoul (Remote)",
      period: "Jan – Jul 2023",
      metric: "150+",
      metricLabel: "PostgreSQL extensions",
      tone: "surface" as ExperienceTone,
      bullets: [
        "Built PostgreSQL extensions for Oracle compatibility, encryption, and encoding and decoding.",
        "Optimized schemas, indexing and queries across GraphQL and REST APIs.",
      ],
    },
    {
      id: "devden",
      role: "Junior Software Developer",
      company: "DevDen",
      location: "Faisalabad",
      period: "Sep – Dec 2022",
      metric: "0→1",
      metricLabel: "hotel management module",
      tone: "surface" as ExperienceTone,
      bullets: [
        "Built Ruby on Rails microservices and a hotel management module from scratch.",
      ],
    },
  ],
} as const;

export const education = {
  number: "04",
  label: "Education",
  heading: "Education.",
  items: [
    {
      id: "utu",
      school: "University of Turku, Finland",
      degree: "MSc ICT, Software Engineering",
      period: "Aug 2025 – Present",
      honor: "Dean's List Honors 2026",
      certificateUrl:
        "https://drive.google.com/file/d/1CA9KdwZ8ObgWFS3cfsfGHL2e4esTD8st/view?usp=sharing",
      description:
        "Researching LLM-based coding agents that autonomously resolve code review comments.",
    },
    {
      id: "fast",
      school: "FAST National University, Pakistan",
      degree: "BSc Computer Science",
      period: "2023",
      honor: "Dean's List · 3 semesters",
      certificateUrl:
        "https://drive.google.com/file/d/1LEOogNS4-CJ2pGKLl_BwvutcS72Ed1OM/view?usp=sharing",
      description:
        "Final project: distributed recommender engine with real-time sentiment scoring (50,000+ records).",
    },
  ],
} as const;

export const contact = {
  number: "05",
  label: "Contact",
  heading: "Hiring a software engineer? Let's talk.",
  links: [
    {
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/uswa-nasir",
      href: siteConfig.socials.linkedin,
    },
    {
      label: "GitHub",
      value: "github.com/UswaNasir1",
      href: siteConfig.socials.github,
    },
    {
      label: "Location",
      value: "Turku, Finland · Remote",
      href: null,
    },
  ],
  form: {
    fields: [
      {
        name: "name" as const,
        label: "Your name",
        placeholder: "Jane Doe",
        type: "text" as const,
        required: true,
        autoComplete: "name",
      },
      {
        name: "email" as const,
        label: "Email",
        placeholder: "jane@studio.com",
        type: "email" as const,
        required: true,
        autoComplete: "email",
      },
      {
        name: "subject" as const,
        label: "Subject",
        placeholder: "Product, feature, or system idea",
        type: "text" as const,
        required: false,
        autoComplete: "off",
      },
      {
        name: "message" as const,
        label: "Message",
        placeholder: "What are we building, and why does it matter?",
        type: "textarea" as const,
        required: true,
        autoComplete: "off",
      },
    ],
    note: "I aim to reply within 1–2 business days.",
    submit: "Send message",
  },
} as const;

export const footer = {
  text: `© 2026 ${siteConfig.name} · uswanasir.com`,
} as const;

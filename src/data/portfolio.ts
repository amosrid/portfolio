export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  pinned?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  architectureNote: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  summary: string;
}

export const PROFILE = {
  name: "Amos Priyadi",
  handle: "amosrid",
  headline: "Portfolio of Amos Priyadi",
  bio: "This page contains my projects and portfolio, including Personal Projects, College Projects, and Mini Projects (case studies). Each work showcases my skills and knowledge in various fields, demonstrating my competence and dedication in learning and developing projects.",
  email: "amospriyadi28@gmail.com",
  githubUrl: "https://github.com/amosrid",
  linkedinUrl: "https://www.linkedin.com/in/amos-priyadi",
  portfolioRepoUrl: "https://github.com/amosrid/portfolio",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ielts-go",
    title: "IELTS GO",
    subtitle: "Personal English Learning & IELTS Band 7.5+ Studio",
    badge: "Personal Project · Live Demo",
    pinned: true,
    summary:
      "A personal project I built to help myself learn English and practice for IELTS Band 7.5+ — combining a 3-part Speaking Lab, SM-2 + Feynman Vocabulary Bank, 14-stage grammar roadmap, and a 4-in-1 Immersion & Synthesis Studio.",
    highlights: [
      "Built as a daily self-study companion with in-browser MediaRecorder audio capture, live waveform feedback, and multi-accent Web Speech TTS shadowing.",
      "Vocabulary Bank combining SM-2 spaced repetition intervals with active Feynman recall checks.",
      "Zero-backend localStorage persistence with JSON export/import and optional Gemini AI + Supabase sync.",
    ],
    stack: [
      "JavaScript",
      "HTML5",
      "Tailwind CSS",
      "Web Audio / TTS",
      "Supabase",
      "node:test",
    ],
    repoUrl: "https://github.com/amosrid/ielts",
    liveUrl: "https://ieltsgo.vercel.app",
    architectureNote:
      "Modular browser-first architecture (1-helpers.js through 8-sync.js) designed so I can study anytime offline without being blocked by missing API keys.",
  },
  {
    id: "konsinyasi-umkm",
    title: "Konsinyasi UMKM",
    subtitle: "College Thesis Project — Consignment Operations App",
    badge: "College Thesis · Laravel 13",
    pinned: true,
    summary:
      "My undergraduate thesis (skripsi) project: a full-stack Laravel & MySQL operations platform for jajanan pasar UMKM — managing raw material purchases, product recipes, daily production, partner store distribution, and consignment return reconciliation.",
    highlights: [
      "Tracks raw material stock, multi-ingredient product recipes, and manual actual daily production yields.",
      "Handles partner store distribution with stock validation, sellable vs. non-sellable returns, and automatic revenue calculation.",
      "Computes simple profit (revenue minus raw material & operational spend), period reports, local charts, and rule-based production recommendations.",
    ],
    stack: ["PHP 8.3", "Laravel 13", "MySQL", "Vite", "PHPUnit"],
    repoUrl: "https://github.com/amosrid/konsinyasiumkm",
    architectureNote:
      "Built as a college thesis (skripsi) single-admin operational system with clear financial boundaries, seedable demo data, and PHPUnit test coverage.",
  },
  {
    id: "wp-deepseek-chatbot",
    title: "WP DeepSeek AI Chatbot",
    subtitle: "Mini Project · Internship Plugin Experiment",
    badge: "Internship Experiment · PHP",
    pinned: false,
    summary:
      "A mini project I built while experimenting with WordPress plugin development during my Web Developer Internship at PT Bintang Putra Mobilindo (Jan–Apr 2025). The plugin worked end-to-end with DeepSeek via OpenRouter, though it remained an experiment and was not used in production.",
    highlights: [
      "Built as a hands-on trial during my internship to learn WordPress plugin hooks and external LLM API integration.",
      "Embedded a functional AI chat widget routing prompts to DeepSeek models through OpenRouter.",
    ],
    stack: ["PHP", "WordPress", "OpenRouter API", "DeepSeek"],
    repoUrl: "https://github.com/amosrid/chatbot",
    architectureNote:
      "Experimental internship prototype focused on testing WordPress plugin structure and API integration rather than production deployment.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Web Developer Internship",
    company: "PT Bintang Putra Mobilindo",
    type: "Internship",
    period: "Jan 2025 – Apr 2025 · 4 mos",
    location: "On-site",
    summary:
      "Gained hands-on web development experience on-site and explored building a working WordPress AI chatbot plugin (WP DeepSeek AI Chatbot) as an experimental prototype.",
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: "Practical Domain Modeling",
    description:
      "Translating messy real-world workflows — like consignment returns, raw material recipes, and spaced-repetition intervals — into predictable data rules.",
  },
  {
    title: "Resilient, Local-First UX",
    description:
      "Designing interfaces that stay responsive and useful without heavy dependencies, using native browser APIs, clear fallbacks, and accessible semantics.",
  },
  {
    title: "Tested & Maintainable Delivery",
    description:
      "Backing core business logic with automated checks (PHPUnit, node:test) and clean separation between profile summaries, codebases, and live deployments.",
  },
];

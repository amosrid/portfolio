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

export const PROFILE = {
  name: "Amos Priyadi",
  handle: "amosrid",
  role: "Web Developer",
  headline: "Building practical web applications with clarity and real-world structure.",
  bio: "Web Developer focused on TypeScript, Next.js, JavaScript, PHP, and Laravel — from local-first browser apps to operational UMKM management systems.",
  email: "amospriyadi28@gmail.com",
  githubUrl: "https://github.com/amosrid",
  linkedinUrl: "https://www.linkedin.com/in/amos-priyadi",
  portfolioRepoUrl: "https://github.com/amosrid/portfolio",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ielts-go",
    title: "IELTS GO",
    subtitle: "Interactive Band 7.5+ Study & Speaking Studio",
    badge: "Pinned · Live Demo",
    pinned: true,
    summary:
      "A local-first web application for IELTS Band 7.5+ preparation combining a 3-part Speaking Lab, SM-2 + Feynman Vocabulary Bank, 14-stage grammar roadmap, and a 4-in-1 Immersion & Synthesis Studio.",
    highlights: [
      "In-browser MediaRecorder audio capture, live waveform feedback, and multi-accent Web Speech TTS shadowing.",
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
      "Modular browser-first architecture (1-helpers.js through 8-sync.js) designed so learners are never blocked offline or without API keys.",
  },
  {
    id: "konsinyasi-umkm",
    title: "Konsinyasi UMKM",
    subtitle: "Multi-Product Consignment Operations App",
    badge: "Pinned · Laravel 13",
    pinned: true,
    summary:
      "A full-stack Laravel & MySQL operations platform for jajanan pasar UMKM — managing raw material purchases, product recipes, daily production, partner store distribution, and consignment return reconciliation.",
    highlights: [
      "Tracks raw material stock, multi-ingredient product recipes, and manual actual daily production yields.",
      "Handles partner store distribution with stock validation, sellable vs. non-sellable returns, and automatic revenue calculation.",
      "Computes simple profit (revenue minus raw material & operational spend), period reports, local charts, and rule-based production recommendations.",
    ],
    stack: ["PHP 8.3", "Laravel 13", "MySQL", "Vite", "PHPUnit"],
    repoUrl: "https://github.com/amosrid/konsinyasiumkm",
    architectureNote:
      "Built as a single-admin operational system with clear financial boundaries, seedable demo data, and PHPUnit feature/unit test coverage.",
  },
  {
    id: "wp-deepseek-chatbot",
    title: "WP DeepSeek AI Chatbot",
    subtitle: "WordPress AI Chat Widget Plugin",
    badge: "WordPress · PHP",
    pinned: false,
    summary:
      "A custom PHP plugin that embeds a conversational AI chat widget directly into WordPress sites, routing requests to DeepSeek models through OpenRouter.",
    highlights: [
      "Clean WordPress plugin integration with configurable API routing via OpenRouter.",
      "Lightweight chat widget interface tailored for embedding on existing content sites.",
    ],
    stack: ["PHP", "WordPress", "OpenRouter API", "DeepSeek"],
    repoUrl: "https://github.com/amosrid/chatbot",
    architectureNote:
      "Focused plugin architecture keeping WordPress footprint minimal while bridging external LLM inference.",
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

export const STACK_GROUPS = [
  {
    label: "Frontend & UI",
    items: ["TypeScript", "JavaScript", "Next.js", "React", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    label: "Backend & Data",
    items: ["PHP 8.3", "Laravel 13", "MySQL", "Supabase", "WordPress"],
  },
  {
    label: "Quality & Shipping",
    items: ["Git & GitHub", "Vercel", "PHPUnit", "node:test", "Vite"],
  },
];

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  pinned?: boolean;
  screenshot: string;
  screenshotAlt: string;
  screenshots?: ProjectScreenshot[];
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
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
  responsibilities: string[];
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
    id: "trademind-idx",
    title: "TradeMind IDX",
    subtitle: "AI Indonesian Equity (IDX) Trading Journal & Behavioral Analytics",
    badge: "Personal Project · AI-Driven",
    pinned: true,
    screenshot: "/screenshots/trademind-idx-1-dashboard.png",
    screenshotAlt:
      "TradeMind IDX dashboard showing Net P/L, Win Rate, Profit Factor, Plan Adherence, and Equity Curve",
    screenshots: [
      {
        src: "/screenshots/trademind-idx-1-dashboard.png",
        alt: "TradeMind IDX dashboard showing deterministic KPIs and Equity Curve",
        caption: "Dashboard & Equity Curve",
      },
      {
        src: "/screenshots/trademind-idx-2-analytics.png",
        alt: "TradeMind IDX behavioral charts comparing Entry/Exit Emotions, Plan Adherence, and Setup vs Holding Style",
        caption: "Emotion & Plan Analytics",
      },
      {
        src: "/screenshots/trademind-idx-3-journal.png",
        alt: "TradeMind IDX trade journal table with IDX lot sizing, setup tags, and Close Position action",
        caption: "IDX Trade Journal",
      },
      {
        src: "/screenshots/trademind-idx-4-aicoach.png",
        alt: "TradeMind IDX Gemini AI Behavioral Coach report showing Discipline Score, Top Strengths, and Behavioral Leaks",
        caption: "Gemini AI Behavioral Coach",
      },
    ],
    summary:
      "An end-to-end Indonesian equity (IDX) trading journal and behavioral analytics app built with Next.js 15, Supabase PostgreSQL, and Gemini AI — combining deterministic Rupiah math (100-share lots + 0.15%/0.25% brokerage fees), live Yahoo Finance (.JK) lookup, CSV bulk import, and a 1-click 36-trade demo.",
    highlights: [
      "Deterministic integer-Rupiah analytics (Int/BigInt, zero Float) with single-source-of-truth derived Net P/L, Return %, and date-derived holding styles (Intraday, Swing, Position).",
      "Decoupled entry psychology (Calm, FOMO, Revenge, Euphoric), exit psychology (Disciplined, Panic, Greed, Hopium), and trading plan adherence.",
      "Gemini AI Behavioral Coach with compact portfolio digests, multi-model fallback chain, deterministic rule-based fallback, and 14 Vitest unit tests.",
    ],
    stack: [
      "TypeScript",
      "Next.js 15",
      "Prisma",
      "Supabase",
      "Gemini AI",
      "Recharts",
      "Vitest",
    ],
    architectureNote:
      "Separates deterministic financial math (unit-tested in src/lib/analytics.ts) from probabilistic LLM reasoning so monetary figures are never hallucinated or duplicated in PostgreSQL.",
  },
  {
    id: "trademind-crypto",
    title: "TradeMind Crypto",
    subtitle: "AI Spot & Perpetual Futures Trading Journal (24/7 Analytics)",
    badge: "Personal Project · Spot & Perp",
    pinned: true,
    screenshot: "/screenshots/trademind-crypto-1-dashboard.png",
    screenshotAlt:
      "TradeMind Crypto dashboard showing USDT Net P/L, Win Rate, Profit Factor with liquidation count, and Plan Adherence",
    screenshots: [
      {
        src: "/screenshots/trademind-crypto-1-dashboard.png",
        alt: "TradeMind Crypto USDT dashboard KPIs and market/side filters",
        caption: "USDT Dashboard & KPIs",
      },
      {
        src: "/screenshots/trademind-crypto-2-leverage.png",
        alt: "TradeMind Crypto Leverage Tier chart and Setup vs Holding Style vs WIB Session breakdown",
        caption: "Leverage Tier & Session Analytics",
      },
      {
        src: "/screenshots/trademind-crypto-3-journal.png",
        alt: "TradeMind Crypto Spot and Perpetual Futures journal showing leverage, Long/Short, liquidation badges, and PEPE micro-cap prices",
        caption: "Spot & Perp Journal",
      },
      {
        src: "/screenshots/trademind-crypto-4-aicoach.png",
        alt: "TradeMind Crypto Gemini AI Coach report identifying over-leverage and boredom overtrading leaks",
        caption: "Gemini AI Crypto Coach",
      },
    ],
    summary:
      "A 24/7 cryptocurrency trading journal supporting both Spot (1x) and Perpetual Futures (1x–50x Long/Short) — built with decimal.js precision for micro-cap tokens, notional fee & signed funding calculations, multi-provider live USDT pricing, and a Gemini AI coach.",
    highlights: [
      "Uses PostgreSQL Decimal and decimal.js so fees are accurately calculated on notional size (not margin) and micro-cap prices like PEPEUSDT render without scientific notation.",
      "Anti-distortion breakdowns using capital-weighted ROE% and unlevered price return%, plus UTC-safe session classification (Asia, London, NY Overlap, NY Late) and decoupled isLiquidated flags.",
      "Native-USDT live Spot price fetcher with automatic provider fallback (Binance Vision -> OKX -> KuCoin) and Prisma multi-schema isolation alongside TradeMind IDX.",
    ],
    stack: [
      "TypeScript",
      "Next.js 15",
      "decimal.js",
      "Prisma",
      "Supabase",
      "Gemini AI",
      "Vitest",
    ],
    architectureNote:
      "Shares a Supabase PostgreSQL instance safely via Prisma multiSchema (crypto schema) with strict Zod v4 timestamp-offset validation so 24/7 session analytics never drift across timezones.",
  },
  {
    id: "ielts-go",
    title: "IELTS GO",
    subtitle: "Personal English Learning & IELTS Band 7.5+ Studio",
    badge: "Personal Project · Live Demo",
    pinned: true,
    screenshot: "/screenshots/ielts-go.png",
    screenshotAlt:
      "IELTS GO focus cockpit dashboard showing study streak, daily vocal affirmation, roadmap mastery, and vocabulary bank",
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
    id: "jurnal-belajar-bahasa",
    title: "Jurnal Belajar Bahasa",
    subtitle: "Personal Language Study & Vocabulary Tracker",
    badge: "Personal Project · Live Demo",
    pinned: true,
    screenshot: "/screenshots/jurnal-belajar-bahasa.png",
    screenshotAlt:
      "Jurnal Belajar Bahasa workspace showing daily streak tracker, language switcher for English, Mandarin, and Japanese, and auto-pinyin vocabulary input",
    summary:
      "A personal web app I built to record and organize my language-learning lessons — supporting English, Mandarin (real-time Hanzi-to-Pinyin), Japanese (Romaji), and custom languages with daily vocabulary targets and a streak tracker.",
    highlights: [
      "Built to systematically log daily language study reflections (auto-saved) alongside structured vocabulary entries and bulk quick-input.",
      "Real-time Hanzi to toned Pinyin conversion using pinyin-pro, plus daily vocab target checks and Duolingo-style streak tracking.",
      "Supports Supabase (PostgreSQL, Auth, RLS, and RPC migrations) while automatically falling back to Local Mode (localStorage) when offline or unconfigured.",
    ],
    stack: [
      "TypeScript",
      "React 19",
      "Vite",
      "pinyin-pro",
      "Supabase",
      "Vitest",
    ],
    repoUrl: "https://github.com/amosrid/Jurnal-belajar-bahasa",
    liveUrl: "https://jurnal-belajar-bahasa.vercel.app",
    architectureNote:
      "Combines client-side phonetic tooling and localStorage persistence with structured Supabase SQL migrations so I can log language lessons anywhere.",
  },
  {
    id: "konsinyasi-umkm",
    title: "Konsinyasi UMKM",
    subtitle: "College Thesis Project — Consignment Operations App",
    badge: "College Thesis · Laravel 13",
    pinned: true,
    screenshot: "/screenshots/konsinyasi-umkm.png",
    screenshotAlt:
      "Konsinyasi UMKM Laravel admin dashboard showing daily consignment KPIs, financial balance, and sales day analysis",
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
    screenshot: "/screenshots/wp-deepseek-chatbot.png",
    screenshotAlt:
      "WP DeepSeek AI Chatbot WordPress plugin preview showing the floating AI assistant widget and launcher button",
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
      "Worked on-site building and optimizing WordPress company pages while exploring custom plugin development.",
    responsibilities: [
      "Designed and built responsive WordPress page layouts using Divi.",
      "Implemented on-page SEO optimizations to improve search visibility and page structure.",
      "Diagnosed and reduced heavy page lag and loading delays so websites opened faster and more smoothly.",
      "Experimented with building a working WordPress AI chatbot plugin (WP DeepSeek AI Chatbot) as an internal prototype.",
    ],
  },
];

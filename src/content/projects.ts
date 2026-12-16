import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "precious-metals-trading-platform",
    name: "Precious Metals Trading Platform",
    company: "Bacancy Technology",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Kafka", "WebSockets", "AWS"],
    summary:
      "A UK-based precious metals trading platform serving 20,000+ registered customers and handling peak traffic of 25,000 API requests per hour.",
    bullets: [
      "Architected a multi-tenant payment microservice supporting 3 payment providers across 3 applications, eliminating duplicate integrations and reducing development effort and AWS messaging costs.",
      "Architected a centralized pricing microservice serving 4 applications, delivering live price updates every 2 seconds through Redis and WebSockets while eliminating redundant external API calls.",
      "Unified in-store and online order management across branches, automating invoicing and stock updates.",
    ],
    diagrams: ["payment-orchestration", "pricing-broadcast"],
  },
  {
    slug: "ai-avatar-generation",
    name: "AI Avatar Generation",
    stack: ["Python", "OpenAI", "Leap AI", "Deepgram"],
    summary:
      "An AI-powered platform that generates personalized avatars, built from scratch on OpenAI, Leap AI and Deepgram.",
    bullets: [
      "Built an AI-powered avatar generation platform from scratch, evaluating multiple AI models and automating personalized image generation workflows.",
      "Improved image generation accuracy through prompt refinement and integrated speech-to-text capabilities.",
    ],
  },
  {
    slug: "multi-sports-booking-platform",
    name: "Multi-Sports Booking Platform",
    company: "Citrusbug Technolabs",
    stack: ["Python", "Django", "PostgreSQL", "Kafka", "AWS", "Stripe"],
    summary:
      "A single platform for individual and group bookings, tournament scheduling and membership management.",
    bullets: [
      "Unified individual and group bookings, tournament scheduling and membership management within a single platform.",
      "Enabled flexible online payments, recurring memberships and split-bill collection through Stripe.",
      "Optimized database queries to improve application performance during peak booking hours.",
    ],
    diagrams: ["booking-split-payment"],
  },
];

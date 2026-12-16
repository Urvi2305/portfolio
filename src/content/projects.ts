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
      "Unified in-store and online order management across branches, automating invoicing and stock updates.",
      "Built Pinecone-based semantic search across 1,500+ products, so customers can search in natural language.",
      "Designed event-driven notifications on AWS SNS for stock replenishment, order monitoring and customer onboarding failures.",
    ],
    caseStudies: [
      {
        title: "One payment service for three applications",
        problem:
          "Three applications had to work with three payment providers, and integrating them separately in each one meant duplicate work.",
        approach:
          "Built one multi-tenant payment microservice where each tenant's configuration decides which provider is live, using idempotency and retries to keep transactions reliable.",
        result:
          "3 applications share one integration layer for 3 providers, with less development effort and lower AWS messaging costs.",
      },
      {
        title: "Live pricing without redundant API calls",
        problem:
          "Pricing logic was spread across applications, causing redundant calls to the external pricing API and costing the client thousands of dollars per month.",
        approach:
          "Centralized pricing in one microservice, with Redis for shared state and WebSockets to push updates to every application.",
        result: "4 applications receive live prices every 2 seconds from a single source. Redundant API calls are gone, and API costs are down by about two-thirds.",
      },
      {
        title: "Zero-downtime customer migration",
        problem:
          "Customer, orders and inventory data had to leave a legacy database whose relationships first had to be worked out.",
        approach:
          "Reverse-engineered the legacy relationships and reconstructed the relational mappings for the new system.",
        result: "20,000+ customer records, 1,500+ products and stock data migrated with zero downtime.",
      },
      {
        title: "One-click shipping with Royal Mail",
        problem:
          "For every order, the client's team entered the details into Royal Mail by hand, added the order to that day's shipment list and generated a QR code with the shipping address.",
        approach:
          "Integrated Royal Mail into the buy-order microservice, so one Ship button in the admin panel runs all three steps. Tracking and customer emails at each shipment stage are automated too.",
        result: "3 manual steps per order became a single click that takes seconds.",
      },
    ],
    diagrams: ["payment-orchestration", "pricing-broadcast"],
  },
  {
    slug: "airyis-ai-marketing-automation",
    name: "Airyis AI Marketing Automation",
    company: "Citrusbug Technolabs",
    stack: ["Python", "Django", "OpenAI", "Kafka", "AWS SNS", "SQS", "SES"],
    summary:
      "A marketing platform where a business describes a campaign once and gets a full schedule of posts, ready to review, for every connected channel.",
    bullets: [
      "Built Kafka-based pipelines that send one campaign event to email, Facebook, WhatsApp and Twitter.",
      "Centralized campaign performance tracking through event-driven customer engagement analytics.",
    ],
    caseStudies: [
      {
        title: "From one brief to a scheduled campaign",
        problem:
          "Preparing a campaign by hand took 2-3 hours, with separate content and images needed for each social media channel.",
        approach:
          "A business registers and adds its details, then enters a topic, a short description, an end date and a posting interval, such as every 2 or 4 days. One click generates a post for each date, with drafts and images specific to every connected channel.",
        result:
          "The business reviews everything once, and approved posts publish automatically on schedule. Preparation takes 4-5 minutes.",
      },
    ],
    diagrams: ["kafka-dispatch"],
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

import type { Job } from "./types";

export const experience: Job[] = [
  {
    id: "bacancy",
    company: "Bacancy Technology",
    role: "Senior Software Engineer - Technical Lead",
    start: "Mar 2025",
    end: "present",
    location: "Ahmedabad",
    domain: "UK-based precious metals trading platform",
    bullets: [
      "Architected a multi-tenant payment microservice for 3 applications and 3 payment providers, with per-tenant configuration of the live provider and idempotent, retry-safe transaction handling, eliminating duplicate integrations and reducing development effort and AWS messaging costs.",
      "Architected a centralized pricing microservice serving 4 applications, delivering live price updates every 2 seconds through Redis and WebSockets, eliminating redundant external API calls and cutting a pricing API bill of thousands of dollars per month by about two-thirds.",
      "Migrated 20,000+ customer records with zero downtime by reverse-engineering legacy database relationships and reconstructing relational mappings.",
      "Reduced API response times from 1.4-1.6 seconds to 400-500 ms, achieving approximately 70% latency reduction and improving the product browsing experience.",
      "Architected and led backend development for a UK-based precious metals trading platform serving 20,000+ registered customers and handling peak traffic of 25,000 API requests per hour.",
      "Resolved multi-branch inventory discrepancies and billing inefficiencies by unifying in-store and online order management, automating invoicing and stock updates.",
      "Integrated Royal Mail shipping into the trading platform's buy-order microservice, replacing 3 manual steps per order (order entry, daily shipment list, QR code generation) with a single click that takes seconds, plus order tracking and automated customer emails at each shipment stage.",
      "Provided technical leadership to a team of 20 engineers, owning system architecture, database design, sprint planning, task allocation, code reviews and technical guidance while managing client communication and delivery priorities.",
    ],
  },
  {
    id: "citrusbug",
    company: "Citrusbug Technolabs",
    role: "Backend Engineer",
    start: "Jan 2023",
    end: "Mar 2025",
    location: "Ahmedabad - Remote",
    domain: "SaaS · AI · Analytics · Marketing Automation (US & UK clients)",
    bullets: [
      "Delivered 5 backend projects, architecting 3 from scratch using Python, Django and FastAPI, with end-to-end ownership from system design to production.",
      "Reduced manual campaign preparation time from 2-3 hours to 4-5 minutes by automating platform-specific content generation, image creation, campaign scheduling and multi-channel publishing.",
      "Enabled data-driven marketing decisions through AWS SNS and SQS-based analytics, tracking customer engagement, email interactions and social media performance.",
      "Improved backend performance by identifying slow queries and memory bottlenecks, optimizing PostgreSQL queries and implementing Redis caching.",
      "Achieved 85%+ automated test coverage by implementing API-level test cases using Pytest and Jest, improving reliability and reducing regression risks.",
      "Collaborated directly with US and UK clients, translating business requirements into technical solutions and owning delivery from architecture to production.",
    ],
  },
  {
    id: "ark-infosoft",
    company: "ARK Infosoft",
    role: "Data Analyst",
    start: "Dec 2021",
    end: "Jan 2023",
    location: "Ahmedabad",
    domain: "Data & Reporting",
    bullets: [
      "Built Python ETL pipelines to process, transform and validate 100,000+ records monthly.",
      "Automated reporting workflows, reducing manual data-processing effort by 40%.",
    ],
  },
];

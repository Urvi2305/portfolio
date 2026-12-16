import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    category: "Languages & frameworks",
    items: ["Python", "FastAPI", "Django", "Flask", "Node.js", "TypeScript"],
  },
  {
    category: "Backend engineering",
    items: [
      "System Design",
      "Microservices",
      "Distributed Systems",
      "REST APIs",
      "WebSockets",
      "Event-Driven Architecture",
      "OOP",
      "Design Patterns",
    ],
  },
  {
    category: "Databases & caching",
    items: ["PostgreSQL", "Redis", "MySQL", "MongoDB", "Query Optimization", "Database Design"],
  },
  {
    category: "Cloud & infrastructure",
    items: ["AWS (S3, SES, SNS, SQS, Lambda, ECS, CloudWatch)", "Apache Kafka", "Docker", "CI/CD"],
  },
  {
    category: "Generative AI",
    items: [
      "OpenAI",
      "Leap AI",
      "Pinecone",
      "Deepgram",
      "Prompt Engineering",
      "Semantic Search",
      "Vector Embeddings",
    ],
  },
  {
    category: "Testing & security",
    items: ["Pytest", "Jest", "unittest", "JWT", "OAuth 2.0"],
  },
];

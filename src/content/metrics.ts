import type { Metric } from "./types";

export const metrics: Metric[] = [
  {
    id: "api-latency",
    value: 70,
    prefix: "~",
    suffix: "%",
    label: "API latency cut",
    detail: "1.4-1.6 s down to 400-500 ms on product browsing",
  },
  {
    id: "zero-downtime-records",
    value: 20,
    suffix: "K+",
    label: "records migrated, zero downtime",
    detail: "Reverse-engineered legacy database relationships",
  },
  {
    id: "peak-traffic",
    value: 25,
    suffix: "K/hr",
    label: "API requests at peak",
    detail: "Trading platform serving 20,000+ registered customers",
  },
  {
    id: "team-led",
    value: 20,
    suffix: "",
    label: "engineers led",
    detail: "Architecture, sprint planning, code reviews, client delivery",
  },
  {
    id: "campaign-prep",
    value: 5,
    suffix: " min",
    label: "campaign prep, down from 2-3 hours",
    detail: "Automated content, images, scheduling and publishing",
  },
];

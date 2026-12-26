import type { Metadata } from "next";
import { TimeWellSpentCaseStudy } from "@/components/sections/TimeWellSpentCaseStudy";

export const metadata: Metadata = {
  title: "Time Well Spent — 24-Hour Time-Use Case Study | Neeraj Singh",
  description:
    "1,440 Minutes. One Day. Countless Ways to Spend It. Interactive Tableau Public case study analyzing 2003–2025 BLS American Time Use Survey records.",
  openGraph: {
    title: "TIME WELL SPENT — 1,440 Minutes. One Day.",
    description:
      "Interactive Tableau data storytelling analyzing how employed Americans spend their 24 hours across 2003–2025.",
    images: ["/images/time-well-spent/dashboard-overview.webp"],
  },
};

export default function TimeWellSpentPage() {
  return <TimeWellSpentCaseStudy />;
}

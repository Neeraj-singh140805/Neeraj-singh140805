import type { Metadata } from "next";
import { FutureOfWorkCaseStudy } from "@/components/sections/FutureOfWorkCaseStudy";

export const metadata: Metadata = {
  title: "Future of Work 2030 — AI, Jobs, Salaries & Skills | Neeraj Singh",
  description:
    "Decoding the Future of Jobs, AI & Skills. Interactive 4-dashboard Tableau intelligence analyzing 500+ job-market records across AI adoption, automation risk, salary trends, and 2030 skills.",
  openGraph: {
    title: "FUTURE OF WORK 2030 — Decoding the Future of Jobs, AI & Skills.",
    description:
      "500+ job-market records, 20+ visualizations & KPIs: 29.4% High AI adoption, 48.7% Transportation high-risk roles, Ops Manager ~$96K, Finance ~$94K, Python #1 skill.",
    images: ["/images/future-work.webp"],
  },
};

export default function FutureOfWorkPage() {
  return <FutureOfWorkCaseStudy />;
}

import type { Metadata } from "next";
import { NetflixCaseStudy } from "@/components/sections/NetflixCaseStudy";

export const metadata: Metadata = {
  title: "Netflix Data Intelligence — Case Study | Neeraj Singh",
  description:
    "Behind the Screen. Beyond the Numbers. Interactive Tableau analytics exploring 8,778 Netflix titles across genres, ratings, release trends, global footprint, and cast/director intelligence.",
  openGraph: {
    title: "NETFLIX DATA INTELLIGENCE — Behind Every Title, There Is a Story.",
    description:
      "8,778 Netflix titles analyzed: 69.6% Movies vs. 30.4% TV Shows, TV-MA dominant rating, 2018 peak release year, and interactive Tableau Public dashboard.",
    images: ["/images/netflix/poster-wall.webp"],
  },
};

export default function NetflixProjectPage() {
  return <NetflixCaseStudy />;
}

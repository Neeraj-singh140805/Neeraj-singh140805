import type { Metadata } from "next";
import { ZomatoCaseStudy } from "@/components/sections/ZomatoCaseStudy";

export const metadata: Metadata = {
  title: "Zomato Delivery Intelligence — Case Study | Neeraj Singh",
  description:
    "Beyond Orders. Understanding Every Delivery. End-to-end Tableau analytics across 45,000+ Zomato delivery records diagnosing multi-order batching, traffic, weather, and metro peak demand.",
  openGraph: {
    title: "ZOMATO DELIVERY INTELLIGENCE — Beyond Orders.",
    description:
      "45,000+ delivery records analyzed: ~26 min baseline vs. ~47 min multi-order (~81% increase), 4.63 rating, 77%+ metro peak demand.",
    images: ["/images/zomato.webp"],
  },
};

export default function ZomatoProjectPage() {
  return <ZomatoCaseStudy />;
}

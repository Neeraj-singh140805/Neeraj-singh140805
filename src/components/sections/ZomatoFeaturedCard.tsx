"use client";

import React from "react";
import { BookOpen, Database, ExternalLink, Eye, Truck } from "lucide-react";
import { ZOMATO_CONFIG } from "@/data/zomato";
import { FeaturedProjectCard } from "@/components/sections/FeaturedProjectCard";
import { ZomatoInteractivePanel } from "@/components/sections/ZomatoInteractivePanel";

export function ZomatoFeaturedCard() {
  return (
    <FeaturedProjectCard
      variant="zomato"
      eyebrowBadge="FEATURED ANALYTICS PROJECT · PROJECT 02"
      eyebrowIcon={<Truck className="h-3.5 w-3.5 text-[#FF8A45]" />}
      metaBadge="45,000+ DELIVERY RECORDS · TABLEAU BI"
      metaIcon={<Database className="h-3.5 w-3.5 text-[#E23744]" />}
      title={ZOMATO_CONFIG.title}
      subtitle={ZOMATO_CONFIG.tagline}
      quote={ZOMATO_CONFIG.description}
      previewImage={ZOMATO_CONFIG.coverImage}
      previewAlt="ZOMATO DELIVERY INTELLIGENCE Genuine Tableau Dashboard Screenshot"
      previewHref={ZOMATO_CONFIG.tableauPublicUrl}
      previewExternal
      previewTopLeftBadge="ACTUAL TABLEAU WORKBOOK"
      previewActionLabel="VIEW DASHBOARD"
      previewActionIcon={<Eye className="h-3.5 w-3.5" />}
      description={ZOMATO_CONFIG.problemStatement}
      metrics={ZOMATO_CONFIG.headlineMetrics}
      tags={ZOMATO_CONFIG.technologies}
      primaryAction={{
        label: "EXPLORE INTERACTIVE DASHBOARD",
        href: ZOMATO_CONFIG.tableauPublicUrl,
        external: true,
        icon: <ExternalLink className="h-4 w-4" />,
      }}
      secondaryAction={{
        label: "VIEW PROJECT DETAILS",
        href: "/projects/zomato",
        icon: <BookOpen className="h-4 w-4 text-[#FF8A45]" />,
      }}
      rightPanel={<ZomatoInteractivePanel />}
    />
  );
}

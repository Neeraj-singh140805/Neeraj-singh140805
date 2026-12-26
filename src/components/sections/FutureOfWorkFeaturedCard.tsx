"use client";

import React from "react";
import { BookOpen, Cpu, Database, ExternalLink, Eye } from "lucide-react";
import { FUTURE_OF_WORK_CONFIG } from "@/data/futureOfWork";
import { FeaturedProjectCard } from "@/components/sections/FeaturedProjectCard";
import { FutureOfWorkInteractivePanel } from "@/components/sections/FutureOfWorkInteractivePanel";

export function FutureOfWorkFeaturedCard() {
  return (
    <FeaturedProjectCard
      variant="future-of-work"
      eyebrowBadge="FEATURED ANALYTICS PROJECT · PROJECT 03"
      eyebrowIcon={<Cpu className="h-3.5 w-3.5 text-[#27D9E8]" />}
      metaBadge="500+ RECORDS · 20+ KPIS & VISUALIZATIONS"
      metaIcon={<Database className="h-3.5 w-3.5 text-[#2678FF]" />}
      title={FUTURE_OF_WORK_CONFIG.title}
      subtitle={FUTURE_OF_WORK_CONFIG.tagline}
      quote={FUTURE_OF_WORK_CONFIG.description}
      previewImage={FUTURE_OF_WORK_CONFIG.coverImage}
      previewAlt="FUTURE OF WORK 2030 Actual Tableau Dashboard Screenshot"
      previewHref={FUTURE_OF_WORK_CONFIG.tableauPublicUrl}
      previewExternal
      previewTopLeftBadge="ACTUAL TABLEAU DASHBOARD"
      previewActionLabel="VIEW DASHBOARD"
      previewActionIcon={<Eye className="h-3.5 w-3.5" />}
      description={FUTURE_OF_WORK_CONFIG.overviewPrompt}
      metrics={FUTURE_OF_WORK_CONFIG.headlineMetrics}
      tags={FUTURE_OF_WORK_CONFIG.technologies}
      primaryAction={{
        label: "EXPLORE INTERACTIVE DASHBOARD",
        href: FUTURE_OF_WORK_CONFIG.tableauPublicUrl,
        external: true,
        icon: <ExternalLink className="h-4 w-4" />,
      }}
      secondaryAction={{
        label: "VIEW PROJECT DETAILS",
        href: "/projects/future-of-work",
        icon: <BookOpen className="h-4 w-4 text-[#27D9E8]" />,
      }}
      rightPanel={<FutureOfWorkInteractivePanel />}
    />
  );
}

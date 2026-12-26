"use client";

import React from "react";
import { ArrowUpRight, BookOpen, Clock, ExternalLink, Hourglass } from "lucide-react";
import { TIME_WELL_SPENT_CONFIG } from "@/data/timeWellSpent";
import { InteractiveTimeClock } from "@/components/sections/InteractiveTimeClock";
import { FeaturedProjectCard } from "@/components/sections/FeaturedProjectCard";

export function TimeWellSpentFeaturedCard() {
  return (
    <FeaturedProjectCard
      variant="time-well-spent"
      eyebrowBadge="FEATURED DATA STORYTELLING · PROJECT 00"
      eyebrowIcon={<Hourglass className="h-3.5 w-3.5 text-[#D97724]" />}
      metaBadge="2003–2025 · BLS ATUS · 258,954 Person-Day Records"
      metaIcon={<Clock className="h-3.5 w-3.5 text-[#D97724]" />}
      title={TIME_WELL_SPENT_CONFIG.title}
      subtitle={`${TIME_WELL_SPENT_CONFIG.subtitle} · ${TIME_WELL_SPENT_CONFIG.workbookHeadline}`}
      quote={TIME_WELL_SPENT_CONFIG.cardQuote}
      previewImage="/images/time-well-spent/dashboard-overview.webp"
      previewAlt="TIME WELL SPENT Tableau Dashboard Screenshot"
      previewHref="/projects/time-well-spent"
      previewTopLeftBadge="Actual Tableau Workbook Preview"
      previewActionLabel="Read Case Study"
      previewActionIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
      description="An editorial 7-chapter Tableau data story analyzing over two decades of the U.S. Bureau of Labor Statistics American Time Use Survey (2003–2025). It maps how 1,440 daily minutes flow across sleep, paid work, commuting, home & family, and screens—comparing 2003–2019 against 2021–2025."
      metrics={TIME_WELL_SPENT_CONFIG.headlineMetrics}
      tags={[
        "Tableau Public",
        "BLS American Time Use Survey",
        "Time-Use Analysis",
        "24-Hour Clock Storytelling",
        "Weighted Estimates",
        "Data Storytelling",
      ]}
      primaryAction={{
        label: "EXPLORE INTERACTIVE DASHBOARD",
        href: "/projects/time-well-spent#live-dashboard",
        icon: <ExternalLink className="h-4 w-4 text-[#D97724]" />,
      }}
      secondaryAction={{
        label: "VIEW PROJECT DETAILS",
        href: "/projects/time-well-spent",
        icon: <BookOpen className="h-4 w-4" />,
      }}
      rightPanel={<InteractiveTimeClock compact />}
    />
  );
}

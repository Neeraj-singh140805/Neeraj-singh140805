"use client";

import React from "react";
import { BookOpen, Database, ExternalLink, Eye, Film } from "lucide-react";
import { NETFLIX_CONFIG } from "@/data/netflix";
import { FeaturedProjectCard } from "@/components/sections/FeaturedProjectCard";
import { NetflixInteractivePanel } from "@/components/sections/NetflixInteractivePanel";

export function NetflixFeaturedCard() {
  return (
    <FeaturedProjectCard
      variant="netflix"
      eyebrowBadge="FEATURED ANALYTICS PROJECT · PROJECT 01"
      eyebrowIcon={<Film className="h-3.5 w-3.5 text-[#E50914]" />}
      metaBadge="8,778 TITLES · NETFLIX CONTENT ANALYSIS"
      metaIcon={<Database className="h-3.5 w-3.5 text-[#E50914]" />}
      title={NETFLIX_CONFIG.name}
      subtitle="BEHIND THE SCREEN. BEYOND THE NUMBERS."
      quote="An interactive analytics experience exploring Netflix's content library, uncovering patterns in genres, ratings, release trends, and global content distribution."
      previewImage={NETFLIX_CONFIG.coverImage}
      previewAlt="NETFLIX DATA INTELLIGENCE Actual Tableau Dashboard Screenshot"
      previewHref={NETFLIX_CONFIG.tableauPublicUrl}
      previewExternal
      previewTopLeftBadge="ACTUAL TABLEAU DASHBOARD"
      previewActionLabel="VIEW DASHBOARD"
      previewActionIcon={<Eye className="h-3.5 w-3.5" />}
      description="The project analyzes 8,778 Netflix titles using Tableau to investigate content distribution (69.6% Movies vs. 30.4% TV Shows), audience ratings (TV-MA dominant), popular genres (Dramas & Comedies), release-year patterns (2018 peak), geographic trends, and cast & director intelligence (Rajiv Chilaka & Shah Rukh Khan)."
      metrics={[
        {
          label: "Titles Analyzed",
          value: "8,778",
          detail: "Full catalog analytical scope",
          accent: "#E50914",
        },
        {
          label: "Movies Share",
          value: "69.6%",
          detail: "Dominant format across library",
          accent: "#FFFFFF",
        },
        {
          label: "TV Shows Share",
          value: "30.4%",
          detail: "Multi-season serialized titles",
          accent: "#E50914",
        },
        {
          label: "Rating & Peak Year",
          value: "TV-MA · 2018",
          detail: "Most common rating & peak releases",
          accent: "#FFFFFF",
        },
      ]}
      tags={NETFLIX_CONFIG.technologies}
      primaryAction={{
        label: "EXPLORE INTERACTIVE DASHBOARD",
        href: NETFLIX_CONFIG.tableauPublicUrl,
        external: true,
        icon: <ExternalLink className="h-4 w-4" />,
      }}
      secondaryAction={{
        label: "VIEW PROJECT DETAILS",
        href: "/projects/netflix",
        icon: <BookOpen className="h-4 w-4 text-[#ff4d5a]" />,
      }}
      rightPanel={<NetflixInteractivePanel />}
    />
  );
}

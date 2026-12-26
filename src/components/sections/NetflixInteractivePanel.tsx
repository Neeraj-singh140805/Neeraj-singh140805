"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BarChart3,
  Calendar,
  Film,
  PieChart,
  ShieldAlert,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import { NETFLIX_CONFIG } from "@/data/netflix";
import { useMotionConfig } from "@/hooks/useMotionConfig";

const NetflixRingCanvas = dynamic(
  () =>
    import("@/components/three/NetflixRingCanvas").then(
      (mod) => mod.NetflixRingCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border-4 border-[#E50914]/30 bg-[#E50914]/10" />
      </div>
    ),
  }
);

type NetflixLensId = "distribution" | "ratings" | "genres" | "releases";

interface LensMeta {
  id: NetflixLensId;
  shortLabel: string;
  badge: string;
  title: string;
  summary: string;
  worksheets: string[];
  verifiedCallout: string;
  icon: React.ReactNode;
}

const LENSES: LensMeta[] = [
  {
    id: "distribution",
    shortLabel: "Format Split",
    badge: "69.6% Movies · 30.4% TV",
    title: "Movie vs. TV Show Distribution",
    summary:
      "Across 8,778 analyzed Netflix titles, Movies represent 69.6% of the library while TV Shows account for 30.4% (raw catalog extract: 6,131 Movies and 2,676 TV Shows).",
    worksheets: ["Total Titles", "Movie vs TV Show Donut Chart", "Movies / TV"],
    verifiedCallout: "Movies outnumber TV Shows by more than 2 to 1 across the analyzed catalog.",
    icon: <PieChart className="h-3.5 w-3.5" />,
  },
  {
    id: "ratings",
    shortLabel: "Ratings",
    badge: "TV-MA Dominant",
    title: "Content Ratings & Audience Tiers",
    summary:
      "Evaluates maturity classifications across the Content by Age Rating worksheet, identifying TV-MA as the single most frequent content rating on the platform.",
    worksheets: ["Most Common Rating", "Content by Age Rating"],
    verifiedCallout: "TV-MA is confirmed as the dominant rating across Netflix's catalog.",
    icon: <ShieldAlert className="h-3.5 w-3.5" />,
  },
  {
    id: "genres",
    shortLabel: "Genres & Talent",
    badge: "Dramas & Comedies",
    title: "Genre Distribution & Talent Signals",
    summary:
      "Isolates primary genres via SPLIT([listed_in], ',', 1) alongside Directors & Cast Intelligence—highlighting Dramas and Comedies as leading categories.",
    worksheets: ["Top Genres", "Most Prolific Director", "Most Featured Actor"],
    verifiedCallout: "Dramas & Comedies lead genres; Rajiv Chilaka (director) and Shah Rukh Khan (cast) stand out.",
    icon: <Film className="h-3.5 w-3.5" />,
  },
  {
    id: "releases",
    shortLabel: "Release Trends",
    badge: "2018 Peak Year",
    title: "Release-Year Growth & Post-2015 Surge",
    summary:
      "Temporal analysis across Releases by Year (Movies vs TV Shows) and Content Added Over the Years reveals rapid expansion after 2015.",
    worksheets: ["Peak Release Year", "Releases by Year", "Content Added Over the Years"],
    verifiedCallout: "Catalog releases surged sharply post-2015 and reached their peak in 2018.",
    icon: <Calendar className="h-3.5 w-3.5" />,
  },
];

export function NetflixInteractivePanel() {
  const [activeId, setActiveId] = useState<NetflixLensId>("distribution");
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();

  const activeLens = LENSES.find((l) => l.id === activeId) ?? LENSES[0];

  return (
    <div className="rounded-3xl border border-[#E50914]/25 bg-[#121212] p-4 text-white shadow-[0_16px_45px_rgba(0,0,0,0.45)] sm:p-5">
      {/* Header matching InteractiveTimeClock */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E50914] text-white">
            <BarChart3 className="h-4 w-4" />
          </span>
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.18em] text-[#ff4d5a] uppercase">
              Interactive Content Analytics
            </div>
            <div className="text-xs font-semibold text-neutral-300">
              Select a Tableau analytical view
            </div>
          </div>
        </div>

        <span className="rounded-full bg-[#E50914] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-white">
          {activeLens.badge}
        </span>
      </div>

      {/* Interactive Stage matching h-[250px] sm:h-[280px] */}
      <div className="mt-4 space-y-4">
        <div className="relative h-[250px] overflow-hidden rounded-2xl border border-white/10 bg-[#080808] sm:h-[280px]">
          {/* Subtle Poster Backdrop */}
          <Image
            src={NETFLIX_CONFIG.posterWallImage}
            alt="Netflix Analytics Context"
            fill
            className="object-cover opacity-20"
            sizes="(max-width: 1024px) 100vw, 480px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/80" />

          {/* 3D Rotating Red Analytics Ring in center-background */}
          {webglSupported ? (
            <div className="pointer-events-none absolute inset-0 opacity-75">
              <NetflixRingCanvas
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            </div>
          ) : null}

          {/* Foreground Verified Visualization Content */}
          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E50914]/40 bg-[#090909]/85 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#ff4d5a] backdrop-blur-sm">
                {activeLens.icon}
                {activeLens.shortLabel}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-neutral-300">
                8,778 Titles
              </span>
            </div>

            {activeId === "distribution" ? (
              <div className="space-y-3 rounded-xl border border-white/10 bg-[#090909]/85 p-4 backdrop-blur-md">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-white">
                      <Film className="h-3.5 w-3.5 text-[#E50914]" /> Movies
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[#E50914]">
                      69.6%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "69.6%" }}
                      transition={{ duration: 0.7 }}
                      className="h-full rounded-full bg-[#E50914] shadow-[0_0_16px_rgba(229,9,20,0.65)]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-white">
                      <Tv className="h-3.5 w-3.5 text-neutral-300" /> TV Shows
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-neutral-200">
                      30.4%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "30.4%" }}
                      transition={{ duration: 0.7 }}
                      className="h-full rounded-full bg-neutral-200"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#090909]/85 p-4 backdrop-blur-md">
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] text-neutral-400 uppercase">
                    Confirmed Workbook Result
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#E50914] sm:text-xl">
                    {activeLens.badge}
                  </div>
                </div>
                <div className="flex flex-col justify-center border-l border-white/10 pl-3">
                  <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] text-neutral-400 uppercase">
                    <Users className="h-3 w-3 text-[#ff4d5a]" /> Talent &amp; Geo
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white">
                    Rajiv Chilaka · Shah Rukh Khan
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Verified Info Card */}
        <div className="rounded-2xl border border-white/10 bg-[#171717] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#ff4d5a] uppercase">
              {activeLens.title}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-neutral-400">
              Tableau Workbook
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
            {activeLens.summary}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeLens.worksheets.map((ws) => (
              <span
                key={ws}
                className="rounded-full border border-white/10 bg-[#090909] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-neutral-200"
              >
                {ws}
              </span>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-[#E50914]/30 bg-[#E50914]/10 p-3 text-xs text-neutral-100">
            <span className="inline-flex items-center gap-1 font-bold text-[#ff4d5a]">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Finding:
            </span>{" "}
            {activeLens.verifiedCallout}
          </div>
        </div>

        {/* 4 Analytical Lens Selector Buttons */}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {LENSES.map((lens) => {
            const active = lens.id === activeId;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveId(lens.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold transition-all ${
                  active
                    ? "bg-[#E50914] text-white shadow-sm"
                    : "border border-white/10 bg-[#171717] text-neutral-300 hover:border-[#E50914]/60 hover:text-white"
                }`}
              >
                {lens.icon}
                {lens.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CloudRain,
  MapPin,
  PackageCheck,
  Sparkles,
  Star,
  Timer,
  TrafficCone,
} from "lucide-react";
import { ZOMATO_LENSES, type ZomatoAnalyticalLens } from "@/data/zomato";

const LENS_ICONS: Record<ZomatoAnalyticalLens["id"], React.ReactNode> = {
  "delivery-time": <Timer className="h-3.5 w-3.5" />,
  traffic: <TrafficCone className="h-3.5 w-3.5" />,
  weather: <CloudRain className="h-3.5 w-3.5" />,
  "order-type": <PackageCheck className="h-3.5 w-3.5" />,
  city: <MapPin className="h-3.5 w-3.5" />,
  ratings: <Star className="h-3.5 w-3.5" />,
};

export function ZomatoInteractivePanel() {
  const [activeId, setActiveId] =
    useState<ZomatoAnalyticalLens["id"]>("delivery-time");

  const activeLens =
    ZOMATO_LENSES.find((l) => l.id === activeId) ?? ZOMATO_LENSES[0];

  return (
    <div className="rounded-3xl border border-[#E23744]/25 bg-[#121010] p-4 text-white shadow-[0_16px_45px_rgba(0,0,0,0.45)] sm:p-5">
      {/* Header matching Time Well Spent & Netflix panels */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#E23744] to-[#FF8A45] text-white">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.18em] text-[#FF8A45] uppercase">
              Delivery Analytics Panel
            </div>
            <div className="text-xs font-semibold text-neutral-300">
              Inspect 45,000+ delivery performance drivers
            </div>
          </div>
        </div>

        <span className="rounded-full bg-[#E23744] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-white">
          {activeLens.badge}
        </span>
      </div>

      {/* Stage matching h-[250px] sm:h-[280px] */}
      <div className="mt-4 space-y-4">
        <div className="relative flex h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0c0a0a] p-4 sm:h-[280px] sm:p-5">
          <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#E23744]/15 blur-3xl" />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E23744]/40 bg-[#171212] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#FF8A45]">
              {LENS_ICONS[activeLens.id]}
              {activeLens.shortLabel}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#A0A0A0]">
              45,000+ Records
            </span>
          </div>

          {activeId === "delivery-time" || activeId === "traffic" ? (
            <div className="relative z-10 space-y-3 rounded-xl border border-white/10 bg-[#161313]/95 p-4">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-200">Baseline Average Delivery</span>
                  <span className="font-[family-name:var(--font-mono)] text-[#FF8A45]">
                    ~26 min
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(26 / 47) * 100}%` }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#FF8A45]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-200">
                    High Traffic Congestion (+~5 min)
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-amber-300">
                    ~31 min
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(31 / 47) * 100}%` }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-amber-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white">
                    Multi-Order Batched Delivery (+81%)
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[#E23744]">
                    ~47 min
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#E23744] shadow-[0_0_16px_rgba(226,55,68,0.65)]"
                  />
                </div>
              </div>
            </div>
          ) : activeId === "city" ? (
            <div className="relative z-10 space-y-3 rounded-xl border border-white/10 bg-[#161313]/95 p-4">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white">Metro Cities (Peak Hours)</span>
                  <span className="font-[family-name:var(--font-mono)] text-[#E23744]">
                    77%+
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "77%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#E23744]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-300">Non-Metro / Other Windows</span>
                  <span className="font-[family-name:var(--font-mono)] text-[#FF8A45]">
                    &lt;23%
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "23%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#FF8A45]"
                  />
                </div>
              </div>
              <p className="text-[11px] text-[#A0A0A0]">
                4 PM – 7 PM Metro window shows the lowest delay-to-order ratio.
              </p>
            </div>
          ) : (
            <div className="relative z-10 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#161313]/95 p-4">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#A0A0A0] uppercase">
                  Verified Workbook KPI
                </div>
                <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#E23744]">
                  {activeLens.badge}
                </div>
              </div>
              <div className="border-l border-white/10 pl-3">
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#A0A0A0] uppercase">
                  Customer Rating
                </div>
                <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#FF8A45]">
                  4.63 ★
                </div>
                <div className="text-[11px] text-neutral-300">
                  45,000+ orders audited
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Detail Card */}
        <div className="rounded-2xl border border-white/10 bg-[#171515] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#FF8A45] uppercase">
              {activeLens.title}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#A0A0A0]">
              Tableau BI
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
            {activeLens.summary}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeLens.worksheetsUsed.map((ws) => (
              <span
                key={ws}
                className="rounded-full border border-white/10 bg-[#101010] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-neutral-200"
              >
                {ws}
              </span>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-[#E23744]/30 bg-[#E23744]/10 p-3 text-xs text-neutral-100">
            <span className="inline-flex items-center gap-1 font-bold text-[#FF8A45]">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Finding:
            </span>{" "}
            {activeLens.verifiedCallout}
          </div>
        </div>

        {/* 6 Interactive Lens Buttons */}
        <div className="grid grid-cols-3 gap-1.5">
          {ZOMATO_LENSES.map((lens) => {
            const active = lens.id === activeId;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveId(lens.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#E23744] to-[#FF8A45] text-white shadow-sm"
                    : "border border-white/10 bg-[#171515] text-neutral-300 hover:border-[#FF8A45]/60 hover:text-white"
                }`}
              >
                {LENS_ICONS[lens.id]}
                {lens.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

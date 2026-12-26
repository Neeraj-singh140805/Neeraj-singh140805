"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Bot,
  Briefcase,
  Cpu,
  DollarSign,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  FUTURE_OF_WORK_LENSES,
  type FutureOfWorkLens,
} from "@/data/futureOfWork";
import { useMotionConfig } from "@/hooks/useMotionConfig";

const WorkforceNetworkCanvas = dynamic(
  () =>
    import("@/components/three/WorkforceNetworkCanvas").then(
      (mod) => mod.WorkforceNetworkCanvas
    ),
  { ssr: false }
);

const LENS_ICONS: Record<FutureOfWorkLens["id"], React.ReactNode> = {
  "ai-adoption": <Bot className="h-3.5 w-3.5" />,
  salaries: <DollarSign className="h-3.5 w-3.5" />,
  skills: <Cpu className="h-3.5 w-3.5" />,
  transformation: <Briefcase className="h-3.5 w-3.5" />,
  opportunities: <TrendingUp className="h-3.5 w-3.5" />,
  vulnerability: <ShieldAlert className="h-3.5 w-3.5" />,
};

export function FutureOfWorkInteractivePanel() {
  const [activeId, setActiveId] =
    useState<FutureOfWorkLens["id"]>("ai-adoption");
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();

  const activeLens =
    FUTURE_OF_WORK_LENSES.find((l) => l.id === activeId) ??
    FUTURE_OF_WORK_LENSES[0];

  return (
    <div className="rounded-3xl border border-[#2678FF]/35 bg-[#081529] p-4 text-white shadow-[0_16px_45px_rgba(0,0,0,0.45)] sm:p-5">
      {/* Header matching Time Well Spent, Netflix, and Zomato panels */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2678FF]/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#2678FF] to-[#27D9E8] text-slate-950">
            <Cpu className="h-4 w-4" />
          </span>
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.18em] text-[#27D9E8] uppercase">
              Workforce Intelligence Panel
            </div>
            <div className="text-xs font-semibold text-slate-300">
              Explore 500+ roles &amp; 20+ KPIs
            </div>
          </div>
        </div>

        <span className="rounded-full bg-[#2678FF] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-white">
          {activeLens.badge}
        </span>
      </div>

      {/* Stage matching h-[250px] sm:h-[280px] */}
      <div className="mt-4 space-y-4">
        <div className="relative flex h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-[#2678FF]/25 bg-[#061020] p-4 sm:h-[280px] sm:p-5">
          {webglSupported ? (
            <div className="pointer-events-none absolute inset-0 opacity-75">
              <WorkforceNetworkCanvas
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            </div>
          ) : null}

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#27D9E8]/40 bg-[#071426]/90 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#27D9E8] backdrop-blur-sm">
              {LENS_ICONS[activeLens.id]}
              {activeLens.code} · {activeLens.shortLabel}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-300">
              10 Industries
            </span>
          </div>

          {activeId === "ai-adoption" || activeId === "transformation" ? (
            <div className="relative z-10 space-y-3 rounded-xl border border-[#2678FF]/25 bg-[#071426]/88 p-4 backdrop-blur-md">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white">High AI Adoption Roles</span>
                  <span className="font-[family-name:var(--font-mono)] text-[#27D9E8]">
                    29.4%
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "29.4%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#27D9E8]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white">Remote-Friendly Jobs</span>
                  <span className="font-[family-name:var(--font-mono)] text-[#2678FF]">
                    50%+
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "52%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#2678FF]"
                  />
                </div>
              </div>
            </div>
          ) : activeId === "vulnerability" ? (
            <div className="relative z-10 space-y-3 rounded-xl border border-[#2678FF]/25 bg-[#071426]/88 p-4 backdrop-blur-md">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white">
                    Transportation High-Risk Roles
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[#8067FF]">
                    48.7%
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "48.7%" }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-[#8067FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  <span className="text-slate-400">High Risk Total:</span>{" "}
                  <strong className="text-[#27D9E8]">34.0%</strong>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  <span className="text-slate-400">Low Risk Total:</span>{" "}
                  <strong className="text-white">33.4%</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative z-10 grid grid-cols-2 gap-3 rounded-xl border border-[#2678FF]/25 bg-[#071426]/88 p-4 backdrop-blur-md">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                  Highest Paying Role
                </div>
                <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#27D9E8]">
                  ~$96K
                </div>
                <div className="text-[11px] text-slate-300">
                  Operations Manager
                </div>
              </div>
              <div className="border-l border-white/10 pl-3">
                <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400 uppercase">
                  Top Industry &amp; Skill
                </div>
                <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#8067FF]">
                  Finance (~$94K)
                </div>
                <div className="text-[11px] text-slate-300">
                  #1 Skill: Python
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Detail Card */}
        <div className="rounded-2xl border border-[#2678FF]/20 bg-[#0B1F3A]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#27D9E8] uppercase">
              {activeLens.title}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
              4-Dashboard Suite
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {activeLens.summary}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeLens.worksheetsUsed.map((ws) => (
              <span
                key={ws}
                className="rounded-full border border-[#2678FF]/25 bg-[#071426] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-200"
              >
                {ws}
              </span>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-[#27D9E8]/25 bg-[#2678FF]/12 p-3 text-xs text-slate-100">
            <span className="inline-flex items-center gap-1 font-bold text-[#27D9E8]">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Finding:
            </span>{" "}
            {activeLens.verifiedCallout}
          </div>
        </div>

        {/* 6 Interactive Lens Buttons */}
        <div className="grid grid-cols-3 gap-1.5">
          {FUTURE_OF_WORK_LENSES.map((lens) => {
            const active = lens.id === activeId;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveId(lens.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-[family-name:var(--font-mono)] text-[10px] font-bold transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#2678FF] to-[#27D9E8] text-slate-950 shadow-sm"
                    : "border border-[#2678FF]/20 bg-[#071426] text-slate-300 hover:border-[#27D9E8]/60 hover:text-white"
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

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  DatabaseZap,
  BarChart2,
  BrainCircuit,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { useMotionConfig } from "@/hooks/useMotionConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SkillsOrbitCanvas = dynamic(
  () =>
    import("@/components/three/SkillsOrbitCanvas").then(
      (mod) => mod.SkillsOrbitCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border border-sky-400/25 bg-sky-500/10" />
      </div>
    ),
  }
);

const CATEGORY_ICONS: Record<SkillCategory["id"], React.ReactNode> = {
  programming: <Code2 className="h-4 w-4" />,
  analytics: <DatabaseZap className="h-4 w-4" />,
  visualization: <BarChart2 className="h-4 w-4" />,
  ml: <BrainCircuit className="h-4 w-4" />,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<SkillCategory["id"]>("programming");
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="MY ANALYTICAL TOOLKIT"
          title="Interactive 3D Skill Orbit"
          description="Select any orbital discipline to inspect the languages, analytical workflows, visualization platforms, and practical project applications."
        />

        {/* Interactive Orbital Category Selector Pills */}
        <div className="mt-10 flex flex-wrap gap-3">
          {SKILL_CATEGORIES.map((cat) => {
            const active = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`inline-flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                  active
                    ? "border-sky-300/60 bg-sky-500/15 text-white shadow-[0_0_28px_rgba(56,189,248,0.22)]"
                    : "border-sky-400/15 bg-[#070d1f]/65 text-slate-300 hover:border-sky-400/40 hover:text-white"
                }`}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10"
                  style={{
                    backgroundColor: active ? `${cat.accent}28` : "rgba(255,255,255,0.04)",
                    color: cat.accent,
                  }}
                >
                  {CATEGORY_ICONS[cat.id]}
                </span>
                <div>
                  <span className="block font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider">
                    {cat.label}
                  </span>
                  <span className="block text-[11px] text-slate-400">
                    {cat.tools.length} tools &amp; methods
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3D Orbit + Floating Glass Details */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 3D Interactive Orbit System */}
          <div className="glass-panel relative min-h-[340px] overflow-hidden rounded-3xl p-4 sm:min-h-[420px] lg:col-span-5">
            <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#030611]/75 px-3 py-1 backdrop-blur-md">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: activeCategory.accent,
                  boxShadow: `0 0 10px ${activeCategory.accent}`,
                }}
              />
              <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-slate-200 uppercase">
                Click 3D Node · {activeCategory.shortLabel}
              </span>
            </div>

            {webglSupported ? (
              <div className="h-[340px] w-full sm:h-[420px]">
                <SkillsOrbitCanvas
                  activeCategory={activeId}
                  onSelectCategory={setActiveId}
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                />
              </div>
            ) : (
              <div className="flex h-[340px] items-center justify-center">
                <div className="grid grid-cols-2 gap-3 p-6">
                  {SKILL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveId(cat.id)}
                      className="rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4 text-sm font-semibold text-white"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Orbital Node Legend at bottom */}
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex flex-wrap justify-center gap-2">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] transition-all ${
                    cat.id === activeId
                      ? "border-white/30 bg-white/10 text-white"
                      : "border-white/10 bg-[#030611]/70 text-slate-400 hover:text-white"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                  />
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Interactive Floating Glass Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel relative h-full overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
                  style={{ backgroundColor: activeCategory.glow }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-widest uppercase"
                      style={{
                        borderColor: `${activeCategory.accent}55`,
                        backgroundColor: `${activeCategory.accent}18`,
                        color: activeCategory.accent,
                      }}
                    >
                      {CATEGORY_ICONS[activeCategory.id]}
                      {activeCategory.label}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400">
                      DOMAIN NODE ACTIVE
                    </span>
                  </div>

                  <p className="mt-4 text-lg font-medium text-slate-100">
                    {activeCategory.tagline}
                  </p>

                  {/* Tools & Stack Pills */}
                  <div className="mt-6">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-slate-400 uppercase">
                      Tools &amp; Core Capabilities
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {activeCategory.tools.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-[#04091a]/80 px-3.5 py-2 text-sm font-medium text-slate-100 shadow-sm transition-colors hover:border-sky-300/45"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: activeCategory.accent }}
                          />
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Analytical Workflows */}
                  <div className="mt-7">
                    <h3 className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-slate-400 uppercase">
                      <Layers className="h-3.5 w-3.5 text-cyan-300" />
                      Workflow Focus
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {activeCategory.coreCompetencies.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-300/90"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeCategory.accent }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Practical Project Applications */}
                  <div className="mt-7">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-slate-400 uppercase">
                      Practical Applications
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {activeCategory.applications.map((app) => (
                        <a
                          key={app.title}
                          href="#projects"
                          className="group rounded-2xl border border-sky-400/15 bg-white/[0.03] p-4 transition-all hover:border-sky-300/40 hover:bg-sky-500/10"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                              {app.title}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300/80">
                            {app.context}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

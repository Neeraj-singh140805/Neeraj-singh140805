"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Eye,
  Github,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { TimeWellSpentFeaturedCard } from "@/components/sections/TimeWellSpentFeaturedCard";
import { NetflixFeaturedCard } from "@/components/sections/NetflixFeaturedCard";
import { ZomatoFeaturedCard } from "@/components/sections/ZomatoFeaturedCard";
import { FutureOfWorkFeaturedCard } from "@/components/sections/FutureOfWorkFeaturedCard";

export function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | "tableau" | "python">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Exclude netflix, zomato, and future-of-work here because all three render via FeaturedProjectCard
  const standardProjects = (
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)
  ).filter(
    (p) =>
      p.id !== "netflix" && p.id !== "zomato" && p.id !== "future-of-work"
  );

  const showFeaturedTableau = filter === "all" || filter === "tableau";

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="DATA IN ACTION"
            title="Cinematic Analytical Case Studies"
            description="Every project pairs structured data cleaning and statistical exploration with an interactive visual environment tailored to its domain."
          />

          <div className="inline-flex w-fit rounded-2xl border border-sky-400/20 bg-[#070d1f]/80 p-1.5 backdrop-blur-md">
            {(
              [
                { id: "all", label: "All Projects (5)" },
                { id: "tableau", label: "Tableau BI" },
                { id: "python", label: "Python EDA" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  filter === btn.id
                    ? "bg-sky-500/25 text-sky-200 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured & Case Study Cards */}
        <div className="mt-12 space-y-10">
          {showFeaturedTableau ? (
            <>
              <TimeWellSpentFeaturedCard />
              <NetflixFeaturedCard />
              <ZomatoFeaturedCard />
              <FutureOfWorkFeaturedCard />
            </>
          ) : null}

          {standardProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, delay: index * 0.06 }}
              className="group glass-panel relative overflow-hidden rounded-3xl transition-all duration-500 hover:border-white/25"
              style={{
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.55)",
              }}
            >
              {/* Unique Project Atmospheric Tint */}
              <div
                className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: project.theme.surfaceTint }}
              />

              <div className="relative z-10 grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                {/* Preview Image Column */}
                <div
                  className={`relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/90 lg:col-span-6 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block aspect-[16/10] w-full overflow-hidden text-left focus:outline-none"
                    aria-label={`Open ${project.title} details`}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} dashboard preview`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030611]/85 via-transparent to-transparent" />

                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold backdrop-blur-md"
                        style={{
                          borderColor: `${project.theme.accent}66`,
                          backgroundColor: "rgba(3, 6, 17, 0.8)",
                          color: project.theme.accent,
                        }}
                      >
                        <Database className="h-3 w-3" />
                        {project.datasetSize}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#030611]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition-transform group-hover:scale-105">
                        <Eye className="h-3.5 w-3.5" />
                        Inspect Case Study
                      </span>
                    </div>
                  </button>
                </div>

                {/* Analytical Narrative Column */}
                <div
                  className={`flex flex-col lg:col-span-6 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-widest uppercase"
                      style={{
                        borderColor: `${project.theme.accent}55`,
                        backgroundColor: project.theme.badgeBg,
                        color: project.theme.accent,
                      }}
                    >
                      PROJECT {project.number} · {project.theme.label}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300/90">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300/85 sm:text-base">
                    {project.description}
                  </p>

                  {/* Problem Solved */}
                  <div className="mt-4 rounded-2xl border border-white/10 bg-[#030611]/55 p-4">
                    <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      Problem Solved
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {project.problemSolved}
                    </p>
                  </div>

                  {/* Verified Metrics Strip */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {project.keyMetrics.map((km) => (
                      <div
                        key={km.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                      >
                        <div
                          className="font-[family-name:var(--font-display)] text-sm font-bold"
                          style={{ color: project.theme.accent }}
                        >
                          {km.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {km.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tools */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                      style={{
                        background: `linear-gradient(135deg, ${project.theme.accent}, ${project.theme.secondary})`,
                        boxShadow: `0 8px 28px ${project.theme.glow}`,
                      }}
                    >
                      <Eye className="h-4 w-4" />
                      View Project
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10"
                      >
                        Live Dashboard
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-5 py-2.5 text-sm font-semibold text-sky-100 transition-all hover:bg-sky-500/25"
                      >
                        <Github className="h-4 w-4" />
                        GitHub Repo
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

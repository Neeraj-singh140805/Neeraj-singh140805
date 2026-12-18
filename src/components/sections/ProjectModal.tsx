"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  Database,
  Lightbulb,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040c]/85 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-sky-400/25 bg-[#060c1e] shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Accent Top Bar */}
            <div
              className="h-1.5 w-full"
              style={{
                background: `linear-gradient(90deg, ${project.theme.accent}, ${project.theme.secondary})`,
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#030611]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Preview Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950 sm:aspect-[21/10]">
              <Image
                src={project.image}
                alt={`${project.title} Dashboard Preview`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060c1e] via-[#060c1e]/35 to-transparent" />

              <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md"
                    style={{
                      borderColor: `${project.theme.accent}66`,
                      backgroundColor: "rgba(3, 6, 17, 0.78)",
                      color: project.theme.accent,
                    }}
                  >
                    PROJECT {project.number} · {project.theme.label}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-4xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-200/85 sm:text-base">
                    {project.subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-7 p-6 sm:p-8">
              {/* Key Metrics Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.keyMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div
                      className="font-[family-name:var(--font-display)] text-lg font-bold sm:text-xl"
                      style={{ color: project.theme.accent }}
                    >
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div>
                    <h4 className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-widest text-slate-400 uppercase">
                      <Lightbulb className="h-3.5 w-3.5 text-cyan-300" />
                      Problem It Solves
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                      {project.problemSolved}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-slate-400 uppercase">
                      Verified Key Findings &amp; Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: project.theme.accent }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                    <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-400 uppercase">
                      <Database className="h-3.5 w-3.5 text-sky-400" />
                      Dataset Scope
                    </div>
                    <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {project.datasetSize}
                    </p>

                    <div className="mt-5 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-400 uppercase">
                      <Wrench className="h-3.5 w-3.5 text-teal-400" />
                      Tools &amp; Techniques
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.secondaryImage ? (
                    <div className="overflow-hidden rounded-2xl border border-white/10">
                      <Image
                        src={project.secondaryImage}
                        alt={`${project.title} secondary view`}
                        width={934}
                        height={384}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-wrap gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                        style={{
                          background: `linear-gradient(135deg, ${project.theme.accent}, ${project.theme.secondary})`,
                        }}
                      >
                        <ExternalLink className="h-4 w-4" />
                        {project.liveLabel ?? "View Live Dashboard"}
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-sky-500/25"
                      >
                        <Github className="h-4 w-4" />
                        View on GitHub
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

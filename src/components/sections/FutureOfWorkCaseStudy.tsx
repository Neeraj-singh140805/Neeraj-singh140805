"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import {
  FUTURE_OF_WORK_CHAPTERS,
  FUTURE_OF_WORK_CONFIG,
  FUTURE_OF_WORK_LENSES,
} from "@/data/futureOfWork";
import { useMotionConfig } from "@/hooks/useMotionConfig";

const WorkforceNetworkCanvas = dynamic(
  () =>
    import("@/components/three/WorkforceNetworkCanvas").then(
      (mod) => mod.WorkforceNetworkCanvas
    ),
  { ssr: false }
);

function AnimatedKpi({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);
  const { reducedMotion } = useMotionConfig();

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setVal(target);
      return;
    }
    let raf = 0;
    const dur = 1100;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * target);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reducedMotion]);

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function FutureOfWorkCaseStudy() {
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#071426] text-white selection:bg-[#27D9E8]/35">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#2678FF]/20 bg-[#071426]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#2678FF]/30 bg-[#0B1F3A] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:border-[#27D9E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#27D9E8]" />
            Back to Portfolio
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-300 md:flex">
            <a href="#overview" className="hover:text-[#27D9E8]">
              Overview
            </a>
            <a href="#analytical-lenses" className="hover:text-[#27D9E8]">
              Analytics
            </a>
            <a href="#storytelling" className="hover:text-[#27D9E8]">
              Case Study
            </a>
            <a href="#recommendations" className="hover:text-[#27D9E8]">
              Recommendations
            </a>
            <a href="#live-dashboard" className="hover:text-[#27D9E8]">
              Live Tableau
            </a>
          </nav>

          <a
            href={FUTURE_OF_WORK_CONFIG.tableauPublicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2678FF] to-[#27D9E8] px-4 py-1.5 text-xs font-bold text-slate-950"
          >
            Tableau Public
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#2678FF]/20 py-16 sm:py-24">
        {webglSupported ? (
          <div className="pointer-events-none absolute inset-0 z-0 opacity-65">
            <WorkforceNetworkCanvas
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </div>
        ) : null}
        <div
          className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#2678FF]/20 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-[#8067FF]/15 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27D9E8]/45 bg-[#0B1F3A]/90 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                {FUTURE_OF_WORK_CONFIG.tagline}
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl">
                FUTURE OF{" "}
                <span className="bg-gradient-to-r from-[#2678FF] via-[#27D9E8] to-[#8067FF] bg-clip-text text-transparent">
                  WORK 2030
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
                {FUTURE_OF_WORK_CONFIG.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#2678FF]/30 bg-[#0B1F3A]/85 p-5 backdrop-blur-md">
                <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#27D9E8] uppercase">
                  Project Overview
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {FUTURE_OF_WORK_CONFIG.overviewPrompt}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#live-dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2678FF] via-[#27D9E8] to-[#8067FF] px-7 py-3.5 text-xs font-bold tracking-wider text-slate-950 uppercase shadow-[0_8px_28px_rgba(39,217,232,0.35)] hover:brightness-110 sm:text-sm"
                >
                  EXPLORE INTERACTIVE DASHBOARD
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#analytical-lenses"
                  className="inline-flex items-center gap-2 rounded-full border border-[#27D9E8]/40 bg-[#0B1F3A]/85 px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase hover:border-[#27D9E8] sm:text-sm"
                >
                  EXPLORE FINDINGS
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#2678FF]/45 bg-[#061020] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={FUTURE_OF_WORK_CONFIG.coverImage}
                    alt="Future of Work 2030 Tableau Dashboard"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-300">
                  <span className="font-[family-name:var(--font-mono)]">
                    4-Dashboard Suite · 20+ Visualizations &amp; KPIs
                  </span>
                  <span className="rounded-full bg-[#2678FF]/25 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#27D9E8]">
                    500+ RECORDS
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Verified KPI Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <div className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5 backdrop-blur-md">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#27D9E8] sm:text-3xl">
                <AnimatedKpi target={500} suffix="+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Job-Market Records
              </div>
            </div>
            <div className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5 backdrop-blur-md">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#2678FF] sm:text-3xl">
                <AnimatedKpi target={29.4} decimals={1} suffix="%" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                High AI Adoption Roles
              </div>
            </div>
            <div className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5 backdrop-blur-md">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                <AnimatedKpi target={50} suffix="%+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Remote-Friendly Jobs
              </div>
            </div>
            <div className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5 backdrop-blur-md">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#8067FF] sm:text-3xl">
                <AnimatedKpi target={48.7} decimals={1} suffix="%" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Transportation High Risk
              </div>
            </div>
            <div className="col-span-2 rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5 backdrop-blur-md lg:col-span-1">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#27D9E8] sm:text-3xl">
                ~<AnimatedKpi target={96} prefix="$" suffix="K" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Top Role (Ops Manager)
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8">
        {/* Dataset & Workbook Overview */}
        <section id="overview" className="scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-7 lg:col-span-5">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
                DATASET &amp; RESEARCH QUESTIONS
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                500+ Records Across 10 Industries
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                <li>
                  • <strong>Records:</strong>{" "}
                  {FUTURE_OF_WORK_CONFIG.datasetFacts.totalRecords}
                </li>
                <li>
                  • <strong>Coverage:</strong>{" "}
                  {FUTURE_OF_WORK_CONFIG.datasetFacts.industries} ·{" "}
                  {FUTURE_OF_WORK_CONFIG.datasetFacts.companySizes}
                </li>
                <li>
                  • <strong>AI Adoption &amp; Risk Tiers:</strong> High, Medium,
                  Low
                </li>
              </ul>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#27D9E8] uppercase">
                  Core Research Questions
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                  {FUTURE_OF_WORK_CONFIG.datasetFacts.researchQuestions.map(
                    (q) => (
                      <li key={q}>• {q}</li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {FUTURE_OF_WORK_CONFIG.workbookViews.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5"
                >
                  <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-wider text-[#27D9E8] uppercase">
                    Tableau View
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-white">
                    {v.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {v.sheets}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Analytical Lenses A-F */}
        <section id="analytical-lenses" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
            WORKFORCE ANALYTICS DIMENSIONS (A – F)
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            AI Adoption, Salaries, Skills &amp; Risk
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FUTURE_OF_WORK_LENSES.map((lens) => (
              <div
                key={lens.id}
                className="flex flex-col justify-between rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#2678FF]/25 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#27D9E8]">
                    {lens.code} · {lens.badge}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {lens.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {lens.summary}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                  {lens.worksheetsUsed.map((ws) => (
                    <span
                      key={ws}
                      className="rounded-md bg-[#071426] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-300"
                    >
                      {ws}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8-Part Case Study Storytelling */}
        <section id="storytelling" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
            PROJECT STORYTELLING (1 – 8)
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            From Raw Records to 2030 Strategy
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FUTURE_OF_WORK_CHAPTERS.map((ch) => (
              <div
                key={ch.number}
                className="rounded-2xl border border-[#2678FF]/25 bg-[#0B1F3A]/80 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#27D9E8]">
                    SECTION {ch.number}
                  </span>
                  <Layers className="h-4 w-4 text-[#8067FF]" />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {ch.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {ch.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendations from Dashboard 4 */}
        <section id="recommendations" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
            WORKFORCE RECOMMENDATIONS (DASHBOARD 4)
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Action Plans for Students, Professionals &amp; Businesses
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FUTURE_OF_WORK_CONFIG.recommendationsByAudience.map((grp) => (
              <div
                key={grp.audience}
                className="rounded-2xl border border-[#27D9E8]/25 bg-[#0B1F3A]/85 p-6"
              >
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#27D9E8]">
                  {grp.audience}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {grp.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2678FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Live Tableau Integration */}
        <section id="live-dashboard" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#27D9E8] uppercase">
                LIVE TABLEAU PUBLIC DASHBOARD
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Interactive Future of Work 2030 Workbook
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#2678FF]/35 bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#27D9E8]"
              >
                {isExpanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" /> Compact Height
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" /> Expand View
                  </>
                )}
              </button>

              <a
                href={FUTURE_OF_WORK_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2678FF] to-[#27D9E8] px-5 py-2.5 text-xs font-bold text-slate-950"
              >
                Open on Tableau Public
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#2678FF]/35 bg-[#061020] shadow-2xl">
            {!embedError ? (
              <div className="relative w-full">
                {!embedLoaded ? (
                  <div className="flex items-center justify-between border-b border-[#2678FF]/20 bg-[#0B1F3A] px-5 py-3 text-xs text-slate-300">
                    <span className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 animate-pulse text-[#27D9E8]" />
                      Loading Future of Work 2030 Tableau Public dashboard...
                    </span>
                    <button
                      type="button"
                      onClick={() => setEmbedError(true)}
                      className="font-semibold text-[#27D9E8] underline"
                    >
                      Use fallback link
                    </button>
                  </div>
                ) : null}

                <div
                  className={`relative w-full transition-all duration-300 ${
                    isExpanded ? "h-[880px]" : "h-[640px] sm:h-[760px]"
                  }`}
                >
                  <iframe
                    src={FUTURE_OF_WORK_CONFIG.tableauEmbedUrl}
                    title="Future of Work 2030 — Tableau Public Dashboard"
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    onLoad={() => setEmbedLoaded(true)}
                    onError={() => setEmbedError(true)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center bg-[#0B1F3A] p-10 text-center">
                <Sparkles className="h-10 w-10 text-[#27D9E8]" />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  Embedded View Unavailable
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-300">
                  Your browser or network blocked the embedded Tableau iframe.
                  Launch the full interactive workbook on Tableau Public below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={FUTURE_OF_WORK_CONFIG.tableauPublicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2678FF] to-[#27D9E8] px-6 py-3 text-xs font-bold text-slate-950 uppercase"
                  >
                    Open on Tableau Public
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEmbedError(false);
                      setEmbedLoaded(false);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#2678FF]/40 bg-[#071426] px-5 py-3 text-xs font-semibold text-white uppercase"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Embed
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2678FF]/20 bg-[#0B1F3A] px-6 py-3.5 text-xs text-slate-300">
              <span>Official Tableau Public Dashboard URL:</span>
              <a
                href={FUTURE_OF_WORK_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#27D9E8] hover:underline"
              >
                public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

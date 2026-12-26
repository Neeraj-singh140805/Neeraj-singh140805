"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sparkles,
  Truck,
} from "lucide-react";
import { ZOMATO_CONFIG, ZOMATO_LENSES } from "@/data/zomato";
import { useMotionConfig } from "@/hooks/useMotionConfig";

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = "",
  prefix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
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

export function ZomatoCaseStudy() {
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#101010] text-white selection:bg-[#E23744]/40">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101010]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171515] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:border-[#FF8A45]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#E23744]" />
            Back to Portfolio
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-[#A0A0A0] md:flex">
            <a href="#overview" className="hover:text-[#FF8A45]">
              Overview
            </a>
            <a href="#methodology" className="hover:text-[#FF8A45]">
              Methodology
            </a>
            <a href="#performance" className="hover:text-[#FF8A45]">
              Performance
            </a>
            <a href="#recommendations" className="hover:text-[#FF8A45]">
              Recommendations
            </a>
            <a href="#live-dashboard" className="hover:text-[#FF8A45]">
              Live Tableau
            </a>
          </nav>

          <a
            href={ZOMATO_CONFIG.tableauPublicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E23744] to-[#FF8A45] px-4 py-1.5 text-xs font-semibold text-white"
          >
            Tableau Public
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#E23744]/16 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-[#FF8A45]/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E23744]/45 bg-[#E23744]/15 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
                <Truck className="h-3.5 w-3.5" />
                {ZOMATO_CONFIG.tagline}
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl">
                ZOMATO{" "}
                <span className="bg-gradient-to-r from-[#E23744] to-[#FF8A45] bg-clip-text text-transparent">
                  DELIVERY INTELLIGENCE
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                {ZOMATO_CONFIG.description}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#171515] p-5">
                <div className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#FF8A45] uppercase">
                  Business Problem
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                  {ZOMATO_CONFIG.problemStatement}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#live-dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E23744] to-[#FF8A45] px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_8px_28px_rgba(226,55,68,0.35)] hover:brightness-110 sm:text-sm"
                >
                  EXPLORE INTERACTIVE DASHBOARD
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#performance"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#171515] px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase hover:border-[#FF8A45] sm:text-sm"
                >
                  VIEW PERFORMANCE INSIGHTS
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E23744]/35 bg-[#0c0a0a] p-3 shadow-2xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={ZOMATO_CONFIG.coverImage}
                    alt="Zomato Delivery Intelligence Tableau Dashboard"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#A0A0A0]">
                  <span className="font-[family-name:var(--font-mono)]">
                    Capstone2Dashboard · 4 Interactive Views
                  </span>
                  <span className="rounded-full bg-[#E23744]/20 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#FF8A45]">
                    45,000+ RECORDS
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Animated KPI Cards */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <div className="rounded-2xl border border-white/10 bg-[#171515] p-5">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#E23744] sm:text-3xl">
                <AnimatedNumber target={45000} suffix="+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Delivery Records
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171515] p-5">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#FF8A45] sm:text-3xl">
                ~<AnimatedNumber target={26} suffix=" min" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Baseline Delivery Time
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171515] p-5">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#E23744] sm:text-3xl">
                ~<AnimatedNumber target={47} suffix=" min" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Multi-Order Delivery (~81% ↑)
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171515] p-5">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                <AnimatedNumber target={4.63} decimals={2} suffix=" ★" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Customer Rating
              </div>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-[#171515] p-5 lg:col-span-1">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#FF8A45] sm:text-3xl">
                <AnimatedNumber target={77} suffix="%+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                Metro Peak Demand
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8">
        {/* Project Overview & Dataset Description */}
        <section id="overview" className="scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/10 bg-[#171515] p-7 lg:col-span-6">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
                PROJECT OVERVIEW &amp; DATASET
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                45,000+ Hyperlocal Order Operations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Evaluated over 45,000 delivery records spanning order timestamps,
                pickup delays, city tier classifications, weather conditions,
                road traffic density, delivery partner age &amp; vehicle
                condition, multiple-delivery batching flags, and customer
                satisfaction ratings.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {ZOMATO_CONFIG.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-[#101010] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-neutral-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {ZOMATO_CONFIG.workbookViews.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl border border-white/10 bg-[#171515] p-5"
                >
                  <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-wider text-[#E23744] uppercase">
                    {v.name}
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                    {v.sheets}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Preparation & Analytical Methodology */}
        <section id="methodology" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
            DATA PREPARATION &amp; METHODOLOGY
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Six-Stage Analytical Pipeline
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ZOMATO_CONFIG.methodologySteps.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-white/10 bg-[#171515] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#E23744]">
                    STAGE {st.step}
                  </span>
                  <Layers className="h-4 w-4 text-[#FF8A45]" />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Findings & Delivery Performance Analysis */}
        <section id="performance" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
            KEY FINDINGS &amp; DELIVERY PERFORMANCE
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Six Operational Dimensions Audited
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ZOMATO_LENSES.map((lens) => (
              <div
                key={lens.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171515] p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E23744]/20 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#FF8A45]">
                    {lens.badge}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {lens.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {lens.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {lens.worksheetsUsed.map((w) => (
                      <span
                        key={w}
                        className="rounded-md bg-[#101010] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#A0A0A0]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Business Recommendations */}
        <section id="recommendations" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
            OPERATIONAL RECOMMENDATIONS
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Data-Driven Dispatch Actions
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {ZOMATO_CONFIG.recommendations.map((rec) => (
              <div
                key={rec.title}
                className="rounded-2xl border border-[#E23744]/25 bg-[#171515] p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#FF8A45]" />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {rec.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full Tableau Dashboard Embed */}
        <section id="live-dashboard" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#FF8A45] uppercase">
                LIVE TABLEAU PUBLIC DASHBOARD
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Interactive Zomato Workbook
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171515] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#FF8A45]"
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
                href={ZOMATO_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E23744] to-[#FF8A45] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Open on Tableau Public
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-white/15 bg-[#121010] shadow-2xl">
            {!embedError ? (
              <div className="relative w-full">
                {!embedLoaded ? (
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#171515] px-5 py-3 text-xs text-neutral-300">
                    <span className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 animate-pulse text-[#FF8A45]" />
                      Loading Zomato Tableau Public dashboard...
                    </span>
                    <button
                      type="button"
                      onClick={() => setEmbedError(true)}
                      className="font-semibold text-[#FF8A45] underline"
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
                    src={ZOMATO_CONFIG.tableauEmbedUrl}
                    title="Zomato Delivery Intelligence — Tableau Public Dashboard"
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    onLoad={() => setEmbedLoaded(true)}
                    onError={() => setEmbedError(true)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center bg-[#171515] p-10 text-center">
                <Sparkles className="h-10 w-10 text-[#FF8A45]" />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  Embedded View Unavailable
                </h3>
                <p className="mt-2 max-w-md text-sm text-neutral-300">
                  Third-party embed restrictions prevented the Tableau iframe
                  from loading here. Open the interactive workbook directly on
                  Tableau Public.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={ZOMATO_CONFIG.tableauPublicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E23744] to-[#FF8A45] px-6 py-3 text-xs font-semibold text-white uppercase"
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#101010] px-5 py-3 text-xs font-semibold text-white uppercase"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Embed
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#171515] px-6 py-3.5 text-xs text-neutral-300">
              <span>Official Tableau Public Dashboard URL:</span>
              <a
                href={ZOMATO_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#FF8A45] hover:underline"
              >
                public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Database,
  ExternalLink,
  Hourglass,
  Layers,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import {
  DASHBOARD_CHAPTERS,
  MINUTE_SHIFT_BREAKDOWN,
  TIME_WELL_SPENT_CONFIG,
} from "@/data/timeWellSpent";
import { InteractiveTimeClock } from "@/components/sections/InteractiveTimeClock";

export function TimeWellSpentCaseStudy() {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  const activeChapter = DASHBOARD_CHAPTERS[activeChapterIdx];
  const maxAbsShift = 24;

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#0C2340]">
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#0C2340]/12 bg-[#FAF6EF]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#0C2340]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0C2340] transition-all hover:border-[#D97724] hover:text-[#D97724]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="hidden items-center gap-4 text-xs font-semibold text-[#0C2340]/75 md:flex">
            <a href="#overview" className="hover:text-[#D97724]">
              Overview
            </a>
            <a href="#data-source" className="hover:text-[#D97724]">
              Data Source
            </a>
            <a href="#approach" className="hover:text-[#D97724]">
              Approach
            </a>
            <a href="#insights" className="hover:text-[#D97724]">
              Key Insights
            </a>
            <a href="#storytelling" className="hover:text-[#D97724]">
              Storytelling
            </a>
            <a href="#live-dashboard" className="hover:text-[#D97724]">
              Live Tableau
            </a>
          </div>

          <a
            href={TIME_WELL_SPENT_CONFIG.tableauPublicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0C2340] px-4 py-1.5 text-xs font-bold text-[#FAF6EF] transition-colors hover:bg-[#143763]"
          >
            Tableau Public
            <ExternalLink className="h-3.5 w-3.5 text-[#D97724]" />
          </a>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#0C2340]/12 bg-gradient-to-b from-[#FAF6EF] to-[#F2E9DA] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0C2340] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.2em] text-[#FAF6EF] uppercase">
                <Hourglass className="h-3.5 w-3.5 text-[#D97724]" />
                Editorial Time-Use Case Study
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#0C2340] sm:text-6xl">
                {TIME_WELL_SPENT_CONFIG.title}
              </h1>
              <p className="mt-3 font-[family-name:var(--font-mono)] text-sm font-bold tracking-[0.14em] text-[#D97724] uppercase">
                {TIME_WELL_SPENT_CONFIG.subtitle}
              </p>
              <p className="mt-2 text-lg font-semibold text-[#1F618D]">
                {TIME_WELL_SPENT_CONFIG.workbookHeadline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#0C2340]/85">
                Every day holds exactly 1,440 minutes. Using two decades of
                U.S. Bureau of Labor Statistics American Time Use Survey
                records (2003–2025), this project maps how everyday life flows
                across 24 hours—and how remote work, commuting, sleep, and
                leisure transformed between 2003–2019 and 2021–2025.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#live-dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0C2340] px-6 py-3 text-xs font-bold tracking-wider text-[#FAF6EF] uppercase shadow-md transition-all hover:bg-[#143763]"
                >
                  Explore Live Tableau Dashboard
                  <ExternalLink className="h-4 w-4 text-[#D97724]" />
                </a>
                <a
                  href="#insights"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C2340]/25 bg-white px-6 py-3 text-xs font-bold tracking-wider text-[#0C2340] uppercase transition-all hover:border-[#D97724]"
                >
                  Jump to Key Insights
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#0C2340]/15 bg-white shadow-[0_24px_70px_rgba(12,35,64,0.16)]">
                <Image
                  src="/images/time-well-spent/hero-artwork.webp"
                  alt="Time Well Spent 24-Hour Clock and Hourglass Artwork"
                  width={1600}
                  height={700}
                  className="h-auto w-full object-cover"
                  priority
                />
                <div className="border-t border-[#0C2340]/10 bg-[#FAF6EF] px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] text-[#0C2340]/75">
                  2003–2025 · American Time Use Survey · U.S. Bureau of Labor Statistics (BLS)
                </div>
              </div>
            </div>
          </div>

          {/* 4 Verified Headline KPIs */}
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {TIME_WELL_SPENT_CONFIG.headlineMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#0C2340]/12 bg-white/85 p-5 shadow-sm"
              >
                <div
                  className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl"
                  style={{ color: m.accent }}
                >
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-bold text-[#0C2340] sm:text-sm">
                  {m.label}
                </div>
                <div className="mt-1 text-xs text-[#0C2340]/70">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {/* 1. PROJECT OVERVIEW */}
        <section id="overview" className="scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
                01 · PROJECT OVERVIEW
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
                1,440 Minutes. One Constant Budget.
              </h2>
              <p className="text-base leading-relaxed text-[#0C2340]/85">
                Unlike income or productivity metrics that grow without ceiling,
                every person begins every day with the exact same 1,440 minutes.
                <strong> TIME WELL SPENT</strong> investigates how employed
                adults allocate those 24 hours across sleep, work, commuting,
                household responsibilities, and leisure—and how daily life
                rebalanced before and after 2020.
              </p>
              <p className="text-base leading-relaxed text-[#0C2340]/85">
                Rather than presenting a single static table, the Tableau
                workbook guides readers through seven progressive analytical
                chapters—moving from the macro 24-hour rhythm down to
                work-location shifts, commute decomposition, and a personal day
                comparison tool.
              </p>
            </div>

            <div className="lg:col-span-7">
              <InteractiveTimeClock />
            </div>
          </div>
        </section>

        {/* 2. DATA SOURCE */}
        <section
          id="data-source"
          className="scroll-mt-24 rounded-3xl border border-[#0C2340]/15 bg-white p-6 shadow-sm sm:p-10"
        >
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
            02 · DATA SOURCE
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
            {TIME_WELL_SPENT_CONFIG.dataSource.survey}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#1F618D]">
            {TIME_WELL_SPENT_CONFIG.dataSource.agency} · Survey Years:{" "}
            {TIME_WELL_SPENT_CONFIG.dataSource.years}
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#0C2340]/10 bg-[#FAF6EF] p-5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0C2340] uppercase">
                <Clock className="h-4 w-4 text-[#D97724]" />
                Survey Scope &amp; Years
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2340]/85">
                Covers <strong>{TIME_WELL_SPENT_CONFIG.dataSource.years}</strong>,
                structured around principal period comparisons:{" "}
                <strong>
                  {TIME_WELL_SPENT_CONFIG.dataSource.comparisonPeriods}
                </strong>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-[#0C2340]/10 bg-[#FAF6EF] p-5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0C2340] uppercase">
                <Database className="h-4 w-4 text-[#5FA8D3]" />
                Population Covered
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2340]/85">
                {TIME_WELL_SPENT_CONFIG.dataSource.population}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D97724]/25 bg-[#D97724]/8 p-5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#D97724] uppercase">
                <AlertTriangle className="h-4 w-4" />
                2020 Methodology Note
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2340]/85">
                {TIME_WELL_SPENT_CONFIG.dataSource.exclusionNote}
              </p>
            </div>
          </div>

          {/* Prepared Dataset Tables from Workbook */}
          <div className="mt-8">
            <h3 className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-wider text-[#0C2340]/70 uppercase">
              Prepared Workbook Extracts (Verified from Time Well Spent.twb)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TIME_WELL_SPENT_CONFIG.dataSource.datasetTables.map((tbl) => (
                <div
                  key={tbl.name}
                  className="rounded-xl border border-[#0C2340]/12 bg-[#FAF6EF]/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0C2340]">
                      {tbl.name}
                    </span>
                    <span className="rounded-full bg-[#5FA8D3]/20 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#0C2340]">
                      {tbl.rows}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#0C2340]/75">{tbl.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ANALYTICAL APPROACH */}
        <section id="approach" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
            03 · ANALYTICAL APPROACH
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
            From Raw Survey Microdata to 24-Hour Storytelling
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Taxonomy Consolidation",
                desc: "Grouped granular ATUS activity codes into seven broad, human-readable categories: Sleep, Work & commute, Home & family, Social & leisure, Screens, Daily needs, and Other activities.",
                icon: <Layers className="h-5 w-5 text-[#5FA8D3]" />,
              },
              {
                step: "02",
                title: "Survey Weighting & Cleaning",
                desc: "Applied ATUS population survey weights across 258,954 person-day rows and excluded disrupted 2020 collection windows from pre/post period comparisons.",
                icon: <Database className="h-5 w-5 text-[#0C2340]" />,
              },
              {
                step: "03",
                title: "Temporal & Structural Decomposition",
                desc: "Aligned 24 hourly bins (04:00 to 03:00), split paid work by location (workplace, home, elsewhere), and decomposed commute drop into Trip Length × Commuter Share.",
                icon: <TrendingUp className="h-5 w-5 text-[#D97724]" />,
              },
              {
                step: "04",
                title: "Interactive Tableau Architecture",
                desc: "Built 14 specialized Tableau worksheets unified in a single 1200×6100 scrollytelling canvas with period toggles and personal 'Build Your Day' demographic filters.",
                icon: <BarChart3 className="h-5 w-5 text-[#1F618D]" />,
              },
            ].map((card) => (
              <div
                key={card.step}
                className="rounded-2xl border border-[#0C2340]/12 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#D97724]">
                    STEP {card.step}
                  </span>
                  {card.icon}
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#0C2340]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0C2340]/80">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. KEY INSIGHTS */}
        <section id="insights" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
            04 · KEY INSIGHTS
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
            Verified Findings From the Tableau Dashboard
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Left: Major Numeric Callouts */}
            <div className="space-y-4 lg:col-span-5">
              {[
                {
                  title: "Sleep Gained +28 Minutes (2003–2025)",
                  body: "Average daily sleep among all Americans aged 15+ rose from 8.57 hours/day to 9.03 hours/day across all days of the week.",
                  tag: "LONG-TERM TREND",
                },
                {
                  title: "Nearly 1 in 4 Paid Work Hours Happen at Home",
                  body: "Share of paid work done at home grew from 7.3% (2003) and 11.6% (pre-2020) to a 28.6% disruption peak before stabilizing at 24.2% in 2025. At 10 a.m., work-from-home jumped from 4.2% to 15.7%.",
                  tag: "WORKPLACE SHIFT",
                },
                {
                  title: "Commuter Share Dropped 71% → 58%",
                  body: "Before 2020, 71 out of 100 employed Americans (71.48%) commuted on a typical weekday; in 2021–2025, that dropped to 58 out of 100 (57.86%).",
                  tag: "COMMUTE PARTICIPATION",
                },
                {
                  title: "Trip Length Stayed Similar (46.2 → 47.2 min)",
                  body: "Average commute per employed person fell from 33.0 to 27.3 minutes per weekday (~5.7-minute drop): fewer commuters account for ~6.3 minutes, offset by +0.6 minutes from slightly longer trips.",
                  tag: "DECOMPOSITION",
                },
              ].map((ins) => (
                <div
                  key={ins.title}
                  className="rounded-2xl border border-[#0C2340]/12 bg-white p-5 shadow-sm"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-wider text-[#D97724] uppercase">
                    {ins.tag}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#0C2340]">
                    {ins.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0C2340]/80">
                    {ins.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Right: Exact Weekday Minute Shift Chart (2003-2019 vs 2021-2025) */}
            <div className="rounded-3xl border border-[#0C2340]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#1F618D] uppercase">
                    Exact Workbook Values · Section 06
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#0C2340]">
                    Where Did the Minutes Go? (2003–2019 vs. 2021–2025)
                  </h3>
                </div>
                <span className="rounded-full bg-[#FAF6EF] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0C2340]">
                  Weighted min/day
                </span>
              </div>

              <div className="mt-6 space-y-2.5">
                {MINUTE_SHIFT_BREAKDOWN.map((row) => {
                  const positive = row.deltaMinutes >= 0;
                  const pct = Math.min(
                    (Math.abs(row.deltaMinutes) / maxAbsShift) * 100,
                    100
                  );
                  return (
                    <div
                      key={row.activity}
                      className="grid grid-cols-12 items-center gap-2 text-xs"
                    >
                      <div className="col-span-5 truncate font-medium text-[#0C2340] sm:col-span-4">
                        {row.activity}
                      </div>
                      <div className="col-span-5 flex items-center sm:col-span-6">
                        <div className="relative h-4 w-full overflow-hidden rounded-full bg-[#FAF6EF]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.max(pct, 2)}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65 }}
                            className="h-full rounded-full"
                            style={{
                              backgroundColor: positive ? "#0C2340" : "#8FA3B8",
                            }}
                          />
                        </div>
                      </div>
                      <div
                        className={`col-span-2 text-right font-[family-name:var(--font-mono)] font-bold ${
                          positive ? "text-[#0C2340]" : "text-[#D97724]"
                        }`}
                      >
                        {row.deltaMinutes > 0
                          ? `+${row.deltaMinutes.toFixed(1)}`
                          : row.deltaMinutes.toFixed(1)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 border-t border-[#0C2340]/10 pt-3 text-xs text-[#0C2340]/70">
                Average weekday changes per employed person, 2003–2019 versus
                2021–2025. Sleep gained the most time (+23.3 min), while TV &amp;
                movies (-7.7 min) and socializing &amp; phone calls (-7.5 min)
                declined most.
              </p>
            </div>
          </div>
        </section>

        {/* 5. VISUAL STORYTELLING */}
        <section id="storytelling" className="scroll-mt-24">
          <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
            05 · VISUAL STORYTELLING
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
            Inside the Tableau Dashboard Chapters
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#0C2340]/80 sm:text-base">
            Select any chapter below to inspect the actual Tableau Public
            visualizations, chart designs, and narrative comparisons.
          </p>

          {/* Chapter Tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            {DASHBOARD_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.number}
                type="button"
                onClick={() => setActiveChapterIdx(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  idx === activeChapterIdx
                    ? "bg-[#0C2340] text-[#FAF6EF] shadow-sm"
                    : "border border-[#0C2340]/15 bg-white text-[#0C2340] hover:border-[#D97724]"
                }`}
              >
                {ch.number} · {ch.title}
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#0C2340]/15 bg-white shadow-md">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full bg-[#FAF6EF] lg:col-span-8">
                <Image
                  src={activeChapter.image}
                  alt={`Chapter ${activeChapter.number}: ${activeChapter.title}`}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              <div className="flex flex-col justify-between border-t border-[#0C2340]/10 bg-[#FAF6EF]/60 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#D97724] uppercase">
                    Chapter {activeChapter.number} — {activeChapter.title}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C2340]">
                    {activeChapter.headline}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#0C2340]/85">
                    {activeChapter.insight}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#0C2340]/10 bg-white p-3.5 text-xs text-[#0C2340]/75">
                  {activeChapter.sourceNote}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. LIVE TABLEAU DASHBOARD */}
        <section id="live-dashboard" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#D97724] uppercase">
                06 · LIVE TABLEAU DASHBOARD
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C2340]">
                Explore the Interactive Workbook
              </h2>
              <p className="mt-1 text-sm text-[#0C2340]/80">
                Toggle between 2003–2019 and 2021–2025, hover hourly bars, and
                test your own 24 hours in Chapter 07.
              </p>
            </div>

            <a
              href={TIME_WELL_SPENT_CONFIG.tableauPublicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D97724] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-md transition-all hover:brightness-105"
            >
              Open Fullscreen on Tableau Public
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#0C2340]/18 bg-white shadow-lg">
            {!embedError ? (
              <div className="relative w-full">
                {!embedLoaded ? (
                  <div className="flex items-center justify-between border-b border-[#0C2340]/10 bg-[#FAF6EF] px-5 py-3 text-xs text-[#0C2340]/75">
                    <span>Loading interactive Tableau Public visualization...</span>
                    <button
                      type="button"
                      onClick={() => setEmbedError(true)}
                      className="font-semibold text-[#D97724] underline"
                    >
                      Show direct link fallback
                    </button>
                  </div>
                ) : null}

                <div className="relative h-[680px] w-full sm:h-[820px]">
                  <iframe
                    src={TIME_WELL_SPENT_CONFIG.tableauEmbedUrl}
                    title="Time Well Spent — Interactive Tableau Public Dashboard"
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    onLoad={() => setEmbedLoaded(true)}
                    onError={() => setEmbedError(true)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center bg-[#FAF6EF] p-10 text-center">
                <Hourglass className="h-10 w-10 text-[#D97724]" />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#0C2340]">
                  Tableau Embed Unavailable in This Browser Context
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#0C2340]/80">
                  Third-party iframe policies or network restrictions prevented
                  the embedded workbook from rendering. You can open the full
                  interactive workbook directly on Tableau Public.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={TIME_WELL_SPENT_CONFIG.tableauPublicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0C2340] px-6 py-3 text-xs font-bold text-[#FAF6EF] uppercase"
                  >
                    Open on Tableau Public
                    <ExternalLink className="h-4 w-4 text-[#D97724]" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEmbedError(false);
                      setEmbedLoaded(false);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#0C2340]/25 bg-white px-5 py-3 text-xs font-bold text-[#0C2340] uppercase"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Embed
                  </button>
                </div>
              </div>
            )}

            {/* Always-available graceful fallback footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0C2340]/10 bg-[#FAF6EF] px-6 py-3.5 text-xs text-[#0C2340]/80">
              <span>
                Having trouble viewing the embedded dashboard? Open it directly
                on Tableau Public.
              </span>
              <a
                href={TIME_WELL_SPENT_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#D97724] hover:underline"
              >
                public.tableau.com/app/profile/neeraj.singh1868/viz/TimeWellSpent/TimeWellSpent
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

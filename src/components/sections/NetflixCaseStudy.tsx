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
  Calendar,
  ExternalLink,
  Film,
  Globe2,
  Layers,
  Maximize2,
  Minimize2,
  PieChart,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import {
  NETFLIX_ANALYTICAL_SECTIONS,
  NETFLIX_CONFIG,
  NETFLIX_STORYTELLING,
  type NetflixAnalyticalDomain,
} from "@/data/netflix";
import { useMotionConfig } from "@/hooks/useMotionConfig";

const NetflixRingCanvas = dynamic(
  () =>
    import("@/components/three/NetflixRingCanvas").then(
      (mod) => mod.NetflixRingCanvas
    ),
  { ssr: false }
);

function AnimatedKpiNumber({
  target,
  decimals,
  suffix,
}: {
  target: number;
  decimals: number;
  suffix: string;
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
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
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
      {formatted}
      {suffix}
    </span>
  );
}

function TiltPosterCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reducedMotion, isMobile } = useMotionConfig();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.1s ease-out",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

const DOMAIN_ICONS: Record<NetflixAnalyticalDomain["id"], React.ReactNode> = {
  distribution: <PieChart className="h-4 w-4 text-[#E50914]" />,
  ratings: <ShieldAlert className="h-4 w-4 text-[#E50914]" />,
  genres: <Film className="h-4 w-4 text-[#E50914]" />,
  geography: <Globe2 className="h-4 w-4 text-[#E50914]" />,
  releases: <Calendar className="h-4 w-4 text-[#E50914]" />,
  talent: <Users className="h-4 w-4 text-[#E50914]" />,
};

export function NetflixCaseStudy() {
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();
  const [activeDomainId, setActiveDomainId] =
    useState<NetflixAnalyticalDomain["id"]>("distribution");
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const activeDomain =
    NETFLIX_ANALYTICAL_SECTIONS.find((s) => s.id === activeDomainId) ??
    NETFLIX_ANALYTICAL_SECTIONS[0];

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#E50914]/40">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:border-[#E50914]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#E50914]" />
            Back to Portfolio
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-neutral-300 md:flex">
            <a href="#analytics-overview" className="hover:text-[#E50914]">
              Overview
            </a>
            <a href="#analytical-sections" className="hover:text-[#E50914]">
              Analytical Modules
            </a>
            <a href="#live-dashboard" className="hover:text-[#E50914]">
              Live Tableau
            </a>
            <a href="#storytelling" className="hover:text-[#E50914]">
              Case Study
            </a>
          </nav>

          <a
            href={NETFLIX_CONFIG.tableauPublicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#f6121d]"
          >
            Tableau Public
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* 2. PROJECT HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/10 py-20">
        {/* Cinematic Poster Background */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={NETFLIX_CONFIG.posterWallImage}
            alt="Netflix Movie and TV Poster Imagery"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/80" />
        </div>

        {/* Glowing Red Accent Lighting */}
        <div
          className="pointer-events-none absolute top-1/3 right-1/4 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[#E50914]/18 blur-[120px]"
          aria-hidden="true"
        />

        {/* 3D Rotating Analytics Ring + Red Data Particles */}
        {webglSupported ? (
          <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-full opacity-90 lg:block lg:w-1/2">
            <NetflixRingCanvas
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </div>
        ) : null}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E50914]/45 bg-[#171717]/90 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#E50914] shadow-[0_0_10px_#E50914]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.2em] text-[#ff4d5a] uppercase">
                  {NETFLIX_CONFIG.tagline}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                NETFLIX{" "}
                <span className="text-[#E50914]">DATA INTELLIGENCE</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-neutral-100 sm:text-2xl"
              >
                &ldquo;{NETFLIX_CONFIG.heroHeadline}&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24 }}
                className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg"
              >
                {NETFLIX_CONFIG.heroDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.32 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#live-dashboard"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E50914] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(229,9,20,0.45)] transition-all hover:bg-[#f6121d]"
                >
                  EXPLORE LIVE DASHBOARD
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#analytics-overview"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#171717]/90 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#E50914]"
                >
                  VIEW PROJECT DETAILS
                </a>
              </motion.div>
            </div>

            {/* Floating Content & Dashboard Cards */}
            <div className="space-y-4 lg:col-span-5">
              <TiltPosterCard className="overflow-hidden rounded-2xl border border-white/15 bg-[#171717]/90 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-md">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <Image
                    src={NETFLIX_CONFIG.coverImage}
                    alt="Netflix Tableau Dashboard Cover"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-neutral-300">
                    Workbook: Netflix_17779544198340
                  </span>
                  <span className="rounded-full bg-[#E50914]/20 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#ff4d5a]">
                    8,778 TITLES
                  </span>
                </div>
              </TiltPosterCard>

              <div className="grid grid-cols-2 gap-3">
                <TiltPosterCard className="rounded-2xl border border-white/10 bg-[#171717]/90 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <Film className="h-4 w-4 text-[#E50914]" />
                    Peak Release Year
                  </div>
                  <div className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    2018
                  </div>
                </TiltPosterCard>

                <TiltPosterCard className="rounded-2xl border border-white/10 bg-[#171717]/90 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <ShieldAlert className="h-4 w-4 text-[#E50914]" />
                    Dominant Rating
                  </div>
                  <div className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#E50914]">
                    TV-MA
                  </div>
                </TiltPosterCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8">
        {/* 3. DATA ANALYTICS OVERVIEW */}
        <section id="analytics-overview" className="scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#E50914] uppercase">
              DATA ANALYTICS OVERVIEW
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              Catalog Scale &amp; Format Composition
            </h2>
            <p className="mt-3 text-base text-neutral-300">
              Verified headline metrics from the Netflix Tableau dashboard across
              all analyzed titles.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {NETFLIX_CONFIG.overviewKpis.map((kpi) => (
              <TiltPosterCard
                key={kpi.label}
                className="rounded-3xl border border-white/10 bg-[#171717] p-7 shadow-lg transition-colors hover:border-[#E50914]/50"
              >
                <div className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-neutral-400 uppercase">
                  {kpi.label}
                </div>
                <div
                  className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold sm:text-5xl"
                  style={{ color: kpi.accent }}
                >
                  <AnimatedKpiNumber
                    target={kpi.numericTarget}
                    decimals={kpi.decimals}
                    suffix={kpi.suffix}
                  />
                </div>
                <p className="mt-2 text-sm text-neutral-400">{kpi.detail}</p>
              </TiltPosterCard>
            ))}
          </div>

          {/* 4 Workbook Dashboards Map */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NETFLIX_CONFIG.workbookDashboards.map((db, idx) => (
              <div
                key={db.id}
                className="rounded-2xl border border-white/10 bg-[#121212] p-5"
              >
                <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-widest text-[#E50914] uppercase">
                  View 0{idx + 1} · {db.name}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {db.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  {db.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. ANALYTICAL SECTIONS A-F */}
        <section id="analytical-sections" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#E50914] uppercase">
                ANALYTICAL MODULES (A – F)
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Six Dimensions of Netflix Intelligence
              </h2>
            </div>

            <a
              href="#live-dashboard"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff4d5a] hover:underline"
            >
              Interact with live charts below <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Interactive Selector Tabs */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {NETFLIX_ANALYTICAL_SECTIONS.map((sec) => {
              const active = sec.id === activeDomainId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveDomainId(sec.id)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-[#E50914] bg-[#E50914]/15 shadow-[0_0_24px_rgba(229,9,20,0.2)]"
                      : "border-white/10 bg-[#171717] hover:border-white/25"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#ff4d5a]">
                      {sec.code}
                    </span>
                    {DOMAIN_ICONS[sec.id]}
                  </div>
                  <span className="mt-2 text-xs font-semibold text-white">
                    {sec.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Analytical Detail Panel */}
          <motion.div
            key={activeDomain.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 rounded-3xl border border-white/12 bg-[#171717] p-6 sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#E50914]/20 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#ff4d5a] uppercase">
                    Section {activeDomain.code} · {activeDomain.dashboardSource}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  {activeDomain.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {activeDomain.summary}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {activeDomain.verifiedPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-neutral-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E50914]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-neutral-400 uppercase">
                    Tableau Workbook Worksheets
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeDomain.worksheetsUsed.map((ws) => (
                      <span
                        key={ws}
                        className="rounded-lg border border-white/10 bg-[#080808] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-neutral-200"
                      >
                        {ws}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Visual Callout Card (100% Verified Metrics Only) */}
              <div className="rounded-2xl border border-white/10 bg-[#080808] p-6 lg:col-span-5">
                <div className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-neutral-400 uppercase">
                  {activeDomain.headlineLabel}
                </div>
                <div className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#E50914]">
                  {activeDomain.headlineMetric}
                </div>

                {activeDomain.id === "distribution" ? (
                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold">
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
                          className="h-full rounded-full bg-[#E50914]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold">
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
                  <div className="mt-6 flex items-center gap-4 rounded-xl border border-white/10 bg-[#171717] p-4">
                    <Image
                      src={NETFLIX_CONFIG.emblemImage}
                      alt="Netflix Analytics Emblem"
                      width={56}
                      height={54}
                      className="rounded-lg"
                    />
                    <div className="text-xs leading-relaxed text-neutral-300">
                      Explore the full interactive charts, filters, and
                      drill-downs for{" "}
                      <strong className="text-white">{activeDomain.title}</strong>{" "}
                      inside the live Tableau dashboard below.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* 5. LIVE TABLEAU INTEGRATION */}
        <section id="live-dashboard" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#E50914] uppercase">
                LIVE TABLEAU PUBLIC DASHBOARD
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Interactive Tableau Workbook
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Navigate across Content Overview, Content Analysis, and
                Directors &amp; Cast Intelligence directly inside the embedded
                workbook.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171717] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#E50914]"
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
                href={NETFLIX_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#f6121d]"
              >
                Open on Tableau Public
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-white/15 bg-[#121212] shadow-2xl">
            {!embedError ? (
              <div className="relative w-full">
                {!embedLoaded ? (
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#171717] px-5 py-3 text-xs text-neutral-300">
                    <span className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 animate-pulse text-[#E50914]" />
                      Loading Netflix Tableau Public visualization...
                    </span>
                    <button
                      type="button"
                      onClick={() => setEmbedError(true)}
                      className="font-semibold text-[#ff4d5a] underline"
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
                    src={NETFLIX_CONFIG.tableauEmbedUrl}
                    title="Netflix Data Intelligence — Interactive Tableau Public Dashboard"
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    onLoad={() => setEmbedLoaded(true)}
                    onError={() => setEmbedError(true)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center bg-[#171717] p-10 text-center">
                <Sparkles className="h-10 w-10 text-[#E50914]" />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  Embedded View Unavailable
                </h3>
                <p className="mt-2 max-w-md text-sm text-neutral-300">
                  Your browser or network blocked the embedded Tableau iframe.
                  Launch the original interactive dashboard directly on Tableau
                  Public below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={NETFLIX_CONFIG.tableauPublicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-6 py-3 text-xs font-semibold text-white uppercase"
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080808] px-5 py-3 text-xs font-semibold text-white uppercase"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Embed
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#171717] px-6 py-3.5 text-xs text-neutral-300">
              <span>Direct Tableau Public Dashboard URL:</span>
              <a
                href={NETFLIX_CONFIG.tableauPublicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#ff4d5a] hover:underline"
              >
                public.tableau.com/app/profile/neeraj.singh1868/viz/Netflix_17779544198340/Dashboard
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. PROJECT STORYTELLING */}
        <section id="storytelling" className="scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.2em] text-[#E50914] uppercase">
              PROJECT STORYTELLING
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              End-to-End Case Study Methodology
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NETFLIX_STORYTELLING.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#171717] p-6 transition-colors hover:border-[#E50914]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#E50914]">
                    CHAPTER {step.number}
                  </span>
                  <Layers className="h-4 w-4 text-neutral-500" />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {step.content}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

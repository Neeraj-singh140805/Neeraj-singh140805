"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Compass, Download } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useMotionConfig } from "@/hooks/useMotionConfig";
import { MagneticButton } from "@/components/ui/MagneticButton";

const DataSphereCanvas = dynamic(
  () =>
    import("@/components/three/DataSphereCanvas").then(
      (mod) => mod.DataSphereCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 animate-pulse rounded-full border border-sky-400/25 bg-sky-500/5 shadow-[0_0_80px_rgba(56,189,248,0.18)]" />
      </div>
    ),
  }
);

export function HeroSection() {
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();

  return (
    <section
      id="hero"
      className="data-grid-bg relative flex min-h-screen items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Volumetric Atmospheric Glows */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-sky-500/18 via-cyan-500/8 to-transparent blur-3xl sm:h-[760px] sm:w-[760px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 left-12 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Giant Centered 3D Data Sphere */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        {webglSupported ? (
          <div className="h-full w-full opacity-90">
            <DataSphereCanvas
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </div>
        ) : (
          <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/10 shadow-[0_0_100px_rgba(56,189,248,0.2)]">
            <div className="h-56 w-56 rounded-full border border-teal-400/30" />
          </div>
        )}
      </div>

      {/* Subtle radial readability scrim at center */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(3,6,17,0.68)_0%,rgba(3,6,17,0.34)_44%,rgba(3,6,17,0.75)_100%)]"
        aria-hidden="true"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-[#070d1f]/80 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
          <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.22em] text-sky-200 uppercase sm:text-xs">
            {SITE_CONFIG.concept} · {SITE_CONFIG.tagline}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-[0.06em] text-white drop-shadow-[0_10px_40px_rgba(3,6,17,0.9)] sm:text-7xl lg:text-8xl"
        >
          NEERAJ{" "}
          <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
            SINGH
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-[family-name:var(--font-mono)] text-sm font-medium tracking-[0.18em] text-cyan-300 uppercase sm:text-base"
        >
          {SITE_CONFIG.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-xl"
        >
          &ldquo;{SITE_CONFIG.heroQuote}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.4)] transition-all hover:brightness-110 hover:shadow-[0_0_42px_rgba(34,211,238,0.55)] sm:text-base"
          >
            <Compass className="h-4 w-4" />
            Explore My Work
          </MagneticButton>

          <MagneticButton
            href={SITE_CONFIG.resumeUrl}
            download="Neeraj_Singh_Resume.pdf"
            className="inline-flex items-center gap-2.5 rounded-full border border-sky-300/30 bg-[#070d1f]/75 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-300/60 hover:bg-sky-500/15 sm:text-base"
          >
            <Download className="h-4 w-4 text-cyan-300" />
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-300/75 transition-colors hover:text-cyan-300"
      >
        <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase">
          SCROLL TO EXPLORE
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-sky-400/35 p-1">
          <ArrowDown className="h-3 w-3 animate-bounce text-cyan-300" />
        </span>
      </motion.a>
    </section>
  );
}

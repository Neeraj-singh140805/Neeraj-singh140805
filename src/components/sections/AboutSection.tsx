"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  Award,
  MapPin,
  Download,
  Github,
  Linkedin,
  BarChart3,
  Mail,
} from "lucide-react";
import {
  ABOUT_COPY,
  SITE_CONFIG,
  TIMELINE_ITEMS,
  type TimelineEntry,
} from "@/data/portfolio";
import { useMotionConfig } from "@/hooks/useMotionConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [filter, setFilter] = useState<"all" | "education" | "milestone">("all");
  const { reducedMotion } = useMotionConfig();

  const filteredTimeline: TimelineEntry[] =
    filter === "all"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((t) => t.kind === filter);

  // Subtle animated data wave background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const waves = [
        { amp: 24, freq: 0.008, speed: 0.015, y: height * 0.35, color: "rgba(56, 189, 248, 0.14)" },
        { amp: 18, freq: 0.011, speed: 0.02, y: height * 0.55, color: "rgba(45, 212, 191, 0.12)" },
        { amp: 28, freq: 0.006, speed: 0.012, y: height * 0.72, color: "rgba(6, 182, 212, 0.1)" },
      ];

      waves.forEach((w, idx) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y =
            w.y +
            Math.sin(x * w.freq + phase * (idx + 1) * 0.65) * w.amp +
            Math.cos(x * w.freq * 0.5 - phase) * (w.amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      phase += 0.022;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  // GSAP scroll-triggered parallax & reveal on floating stats
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-stat-chip", {
        y: 24,
        opacity: 0,
        stagger: 0.1,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stats-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Animated Statistical Wave Backdrop */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Mind Behind The Data"
          title={ABOUT_COPY.heading}
          description="Where analytical curiosity meets structured computer science and artificial intelligence."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Portrait & Floating Statistical Elements */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />

              <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left lg:flex-col lg:text-center">
                <div className="relative h-36 w-36 shrink-0 rounded-2xl border border-sky-400/40 bg-slate-900/70 p-1.5 shadow-[0_0_40px_rgba(56,189,248,0.2)]">
                  <Image
                    src={SITE_CONFIG.profileImage}
                    alt="Neeraj Singh portrait"
                    width={320}
                    height={320}
                    className="h-full w-full rounded-xl object-cover"
                    priority
                  />
                  <span className="absolute -right-2 -bottom-2 rounded-full border border-teal-400/40 bg-[#050a18] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-teal-300 shadow-lg">
                    2024–2028
                  </span>
                </div>

                <div className="mt-5 sm:mt-0 sm:ml-6 lg:mt-6 lg:ml-0">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {SITE_CONFIG.name}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xs tracking-wider text-cyan-300 uppercase">
                    {SITE_CONFIG.role}
                  </p>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-300/80 sm:justify-start lg:justify-center">
                    <GraduationCap className="h-4 w-4 text-sky-400" />
                    Newton School of Technology, Rishihood University
                  </p>
                </div>
              </div>

              {/* Verified Quick Action Row */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/5 text-slate-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/5 text-slate-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.tableau}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tableau Public"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/5 text-slate-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white"
                >
                  <BarChart3 className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email Neeraj Singh"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-white/5 text-slate-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6">
                <MagneticButton
                  href={SITE_CONFIG.resumeUrl}
                  download="Neeraj_Singh_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500/90 to-teal-400/90 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </MagneticButton>
              </div>
            </div>

            {/* Floating Statistical Elements */}
            <div className="about-stats-grid mt-6 grid grid-cols-2 gap-3.5">
              {ABOUT_COPY.floatingStats.map((stat) => (
                <div
                  key={stat.label}
                  className="about-stat-chip glass-panel glass-panel-hover rounded-2xl p-4"
                >
                  <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-sky-300">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-white">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Storytelling + Education + Interactive Timeline */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-4 text-base leading-relaxed text-slate-200/90 sm:text-lg">
                {ABOUT_COPY.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Featured Education Spotlight */}
              <div className="mt-7 rounded-2xl border border-cyan-400/25 bg-cyan-500/5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    <GraduationCap className="h-4 w-4" />
                    Current Degree
                  </span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-[family-name:var(--font-mono)] text-xs text-cyan-200">
                    2024 – 2028
                  </span>
                </div>
                <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  B.Tech in Computer Science and Artificial Intelligence
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Newton School of Technology, Rishihood University
                </p>
              </div>
            </motion.div>

            {/* Interactive Timeline */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    Academic &amp; Analytical Journey
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Filter milestones by education or key technical highlights
                  </p>
                </div>

                <div className="inline-flex rounded-xl border border-sky-400/20 bg-[#040816] p-1">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "education", label: "Education" },
                      { id: "milestone", label: "Highlights" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        filter === tab.id
                          ? "bg-sky-500/25 text-sky-200 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative mt-7 space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-sky-400 before:via-teal-400/60 before:to-transparent">
                {filteredTimeline.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="relative rounded-2xl border border-sky-400/15 bg-white/[0.025] p-5 transition-colors hover:border-sky-400/35"
                  >
                    <span
                      className={`absolute top-6 -left-[22px] h-3 w-3 rounded-full border-2 border-[#030611] ${
                        item.kind === "education"
                          ? "bg-sky-400 shadow-[0_0_10px_#38bdf8]"
                          : "bg-teal-400 shadow-[0_0_10px_#2dd4bf]"
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-sky-300">
                        {item.kind === "education" ? (
                          <GraduationCap className="h-3.5 w-3.5" />
                        ) : (
                          <Award className="h-3.5 w-3.5 text-teal-300" />
                        )}
                        {item.period}
                      </span>
                      {item.location ? (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm font-medium text-cyan-200/80">
                      {item.organization}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-sky-200/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AchievementsSection() {
  const [filter, setFilter] = useState<"all" | "achievement" | "certification">(
    "all"
  );

  const items =
    filter === "all"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.kind === filter);

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="RECOGNITION & CREDENTIALS"
            title="Achievements & Certifications"
            description="Verified hackathon honors, industry job simulations, and specialized data analytics credentials."
          />

          <div className="inline-flex w-fit rounded-2xl border border-sky-400/20 bg-[#070d1f]/80 p-1.5 backdrop-blur-md">
            {(
              [
                { id: "all", label: "All Credentials" },
                { id: "achievement", label: "Achievements" },
                { id: "certification", label: "Certifications" },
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

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isHeroAchievement = item.kind === "achievement";
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className={`glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  isHeroAchievement ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full blur-3xl"
                  style={{ backgroundColor: `${item.accent}24` }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"
                      style={{
                        backgroundColor: `${item.accent}1f`,
                        color: item.accent,
                      }}
                    >
                      {isHeroAchievement ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <BadgeCheck className="h-5 w-5" />
                      )}
                    </span>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold"
                      style={{
                        borderColor: `${item.accent}4d`,
                        backgroundColor: `${item.accent}1a`,
                        color: item.accent,
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-5 font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-400 uppercase">
                    {item.issuer} · {item.date}
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                    {item.description}
                  </p>

                  {item.metadata ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {item.metadata.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-teal-400/20 bg-teal-500/5 p-3.5"
                        >
                          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-teal-300 uppercase">
                            {m.label}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-white">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                    {isHeroAchievement
                      ? "Verified Competition Result"
                      : "Verified Credential"}
                  </span>

                  {item.certificateUrl ? (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/15 px-4 py-1.5 text-xs font-semibold text-sky-200 transition-all hover:bg-sky-500/25 hover:text-white"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

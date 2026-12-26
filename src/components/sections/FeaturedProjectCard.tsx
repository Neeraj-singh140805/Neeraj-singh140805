"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export interface FeaturedMetric {
  label: string;
  value: string;
  detail: string;
  accent: string;
}

export interface FeaturedAction {
  label: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
}

export interface FeaturedProjectCardProps {
  variant: "time-well-spent" | "netflix" | "zomato" | "future-of-work";
  eyebrowBadge: string;
  eyebrowIcon: React.ReactNode;
  metaBadge: string;
  metaIcon: React.ReactNode;
  title: string;
  subtitle: string;
  quote: string;
  previewImage: string;
  previewAlt: string;
  previewHref: string;
  previewExternal?: boolean;
  previewTopLeftBadge: string;
  previewActionLabel: string;
  previewActionIcon: React.ReactNode;
  description: string;
  metrics: FeaturedMetric[];
  tags: string[];
  primaryAction: FeaturedAction;
  secondaryAction: FeaturedAction;
  rightPanel: React.ReactNode;
}

export function FeaturedProjectCard({
  variant,
  eyebrowBadge,
  eyebrowIcon,
  metaBadge,
  metaIcon,
  title,
  subtitle,
  quote,
  previewImage,
  previewAlt,
  previewHref,
  previewExternal = false,
  previewTopLeftBadge,
  previewActionLabel,
  previewActionIcon,
  description,
  metrics,
  tags,
  primaryAction,
  secondaryAction,
  rightPanel,
}: FeaturedProjectCardProps) {
  const isNetflix = variant === "netflix";
  const isZomato = variant === "zomato";
  const isFutureWork = variant === "future-of-work";
  const isDarkTheme = isNetflix || isZomato || isFutureWork;

  const containerClasses = isNetflix
    ? "relative overflow-hidden rounded-[2rem] border-2 border-[#E50914]/40 bg-gradient-to-br from-[#090909] via-[#101010] to-[#171717] text-white shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
    : isZomato
      ? "relative overflow-hidden rounded-[2rem] border-2 border-[#E23744]/40 bg-gradient-to-br from-[#101010] via-[#141010] to-[#1a1311] text-white shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
      : isFutureWork
        ? "relative overflow-hidden rounded-[2rem] border-2 border-[#2678FF]/45 bg-gradient-to-br from-[#071426] via-[#0B1F3A] to-[#081529] text-white shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        : "relative overflow-hidden rounded-[2rem] border-2 border-[#D97724]/35 bg-gradient-to-br from-[#FAF6EF] via-[#F7F1E5] to-[#EFE6D5] text-[#0C2340] shadow-[0_30px_90px_rgba(0,0,0,0.45)]";

  const topBarClasses = isNetflix
    ? "h-2 w-full bg-gradient-to-r from-[#E50914] via-[#ff4d5a] to-[#7a070d]"
    : isZomato
      ? "h-2 w-full bg-gradient-to-r from-[#E23744] via-[#FF8A45] to-[#9b1c26]"
      : isFutureWork
        ? "h-2 w-full bg-gradient-to-r from-[#2678FF] via-[#27D9E8] to-[#8067FF]"
        : "h-2 w-full bg-gradient-to-r from-[#0C2340] via-[#5FA8D3] to-[#D97724]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={containerClasses}
    >
      {/* Top Accent Bar */}
      <div className={topBarClasses} />

      {/* Subtle Corner Atmospheric Accent */}
      {isNetflix ? (
        <>
          <div
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#E50914]/14 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full border border-dashed border-[#E50914]/25"
            aria-hidden="true"
          />
        </>
      ) : isZomato ? (
        <>
          <div
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#E23744]/14 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full border border-dashed border-[#FF8A45]/25"
            aria-hidden="true"
          />
        </>
      ) : isFutureWork ? (
        <>
          <div
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#2678FF]/16 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full border border-dashed border-[#27D9E8]/30"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full border border-[#D97724]/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full border border-dashed border-[#5FA8D3]/35"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.2em] uppercase ${
              isNetflix
                ? "border border-[#E50914]/50 bg-[#E50914]/15 text-[#ff4d5a]"
                : isZomato
                  ? "border border-[#E23744]/50 bg-[#E23744]/15 text-[#FF8A45]"
                  : isFutureWork
                    ? "border border-[#27D9E8]/45 bg-[#2678FF]/20 text-[#27D9E8]"
                    : "bg-[#0C2340] text-[#FAF6EF]"
            }`}
          >
            {eyebrowIcon}
            {eyebrowBadge}
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold ${
              isFutureWork
                ? "border-[#2678FF]/35 bg-[#071426]/85 text-[#27D9E8]"
                : isDarkTheme
                  ? "border-white/15 bg-[#171717] text-neutral-200"
                  : "border-[#0C2340]/20 bg-white/80 text-[#0C2340]"
            }`}
          >
            {metaIcon}
            {metaBadge}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="mt-6 max-w-4xl">
          <h3
            className={`font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl ${
              isDarkTheme ? "text-white" : "text-[#0C2340]"
            }`}
          >
            {title}
          </h3>
          <p
            className={`mt-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] uppercase sm:text-sm ${
              isNetflix
                ? "text-[#E50914]"
                : isZomato
                  ? "text-[#FF8A45]"
                  : isFutureWork
                    ? "text-[#27D9E8]"
                    : "text-[#5FA8D3]"
            }`}
          >
            {subtitle}
          </p>
          <p
            className={`mt-4 text-base leading-relaxed font-medium italic sm:text-lg ${
              isDarkTheme ? "text-neutral-300" : "text-[#0C2340]/85"
            }`}
          >
            &ldquo;{quote}&rdquo;
          </p>
        </div>

        {/* Dual Visual Centerpiece: Left Dashboard Preview + Right Interactive Panel */}
        <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="space-y-5 lg:col-span-6">
            {previewExternal ? (
              <a
                href={previewHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block overflow-hidden rounded-2xl border shadow-lg ${
                  isNetflix
                    ? "border-[#E50914]/35 bg-[#080808]"
                    : isZomato
                      ? "border-[#E23744]/35 bg-[#0c0c0c]"
                      : isFutureWork
                        ? "border-[#2678FF]/45 bg-[#071426] shadow-[0_0_28px_rgba(39,217,232,0.12)]"
                        : "border-[#0C2340]/15 bg-white"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={previewImage}
                    alt={previewAlt}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${
                      isDarkTheme
                        ? "from-[#090909]/90 via-transparent to-transparent"
                        : "from-[#0C2340]/80 via-transparent to-transparent"
                    }`}
                  />
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold ${
                        isDarkTheme
                          ? "border border-white/15 bg-[#090909]/90 text-white"
                          : "bg-[#FAF6EF]/95 text-[#0C2340]"
                      }`}
                    >
                      {previewTopLeftBadge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white ${
                        isNetflix
                          ? "bg-[#E50914]"
                          : isZomato
                            ? "bg-gradient-to-r from-[#E23744] to-[#FF8A45]"
                            : isFutureWork
                              ? "bg-gradient-to-r from-[#2678FF] to-[#27D9E8] text-slate-950"
                              : "bg-[#D97724]"
                      }`}
                    >
                      {previewActionLabel}
                      {previewActionIcon}
                    </span>
                  </div>
                </div>
              </a>
            ) : (
              <Link
                href={previewHref}
                className={`group relative block overflow-hidden rounded-2xl border shadow-lg ${
                  isNetflix
                    ? "border-[#E50914]/35 bg-[#080808]"
                    : isZomato
                      ? "border-[#E23744]/35 bg-[#0c0c0c]"
                      : isFutureWork
                        ? "border-[#2678FF]/45 bg-[#071426] shadow-[0_0_28px_rgba(39,217,232,0.12)]"
                        : "border-[#0C2340]/15 bg-white"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={previewImage}
                    alt={previewAlt}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${
                      isDarkTheme
                        ? "from-[#090909]/90 via-transparent to-transparent"
                        : "from-[#0C2340]/80 via-transparent to-transparent"
                    }`}
                  />
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold ${
                        isDarkTheme
                          ? "border border-white/15 bg-[#090909]/90 text-white"
                          : "bg-[#FAF6EF]/95 text-[#0C2340]"
                      }`}
                    >
                      {previewTopLeftBadge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white ${
                        isNetflix
                          ? "bg-[#E50914]"
                          : isZomato
                            ? "bg-gradient-to-r from-[#E23744] to-[#FF8A45]"
                            : isFutureWork
                              ? "bg-gradient-to-r from-[#2678FF] to-[#27D9E8] text-slate-950"
                              : "bg-[#D97724]"
                      }`}
                    >
                      {previewActionLabel}
                      {previewActionIcon}
                    </span>
                  </div>
                </div>
              </Link>
            )}

            <p
              className={`text-sm leading-relaxed sm:text-base ${
                isDarkTheme ? "text-neutral-300" : "text-[#0C2340]/85"
              }`}
            >
              {description}
            </p>

            {/* Verified Numbers Strip */}
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-2xl border p-3.5 ${
                    isFutureWork
                      ? "border-[#2678FF]/25 bg-[#071426]/80"
                      : isDarkTheme
                        ? "border-white/10 bg-[#171717]/90"
                        : "border-[#0C2340]/12 bg-white/80"
                  }`}
                >
                  <div
                    className="font-[family-name:var(--font-display)] text-lg font-bold sm:text-xl"
                    style={{ color: m.accent }}
                  >
                    {m.value}
                  </div>
                  <div
                    className={`mt-0.5 text-xs font-bold ${
                      isDarkTheme ? "text-white" : "text-[#0C2340]"
                    }`}
                  >
                    {m.label}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      isDarkTheme ? "text-neutral-400" : "text-[#0C2340]/70"
                    }`}
                  >
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                    isFutureWork
                      ? "border-[#2678FF]/30 bg-[#071426]/85 text-[#cfe8ff]"
                      : isDarkTheme
                        ? "border-white/15 bg-[#171717] text-neutral-200"
                        : "border-[#0C2340]/20 bg-white/75 text-[#0C2340]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons (Full width on small screens, inline on sm+) */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              {primaryAction.external ? (
                <a
                  href={primaryAction.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all sm:w-auto sm:text-sm ${
                    isNetflix
                      ? "bg-[#E50914] text-white shadow-[0_8px_28px_rgba(229,9,20,0.35)] hover:bg-[#f6121d]"
                      : isZomato
                        ? "bg-gradient-to-r from-[#E23744] to-[#FF8A45] text-white shadow-[0_8px_28px_rgba(226,55,68,0.35)] hover:brightness-110"
                        : isFutureWork
                          ? "bg-gradient-to-r from-[#2678FF] via-[#27D9E8] to-[#8067FF] text-slate-950 shadow-[0_8px_28px_rgba(39,217,232,0.35)] hover:brightness-110"
                          : "bg-[#0C2340] text-[#FAF6EF] hover:bg-[#143763]"
                  }`}
                >
                  {primaryAction.icon}
                  {primaryAction.label}
                </a>
              ) : (
                <Link
                  href={primaryAction.href}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all sm:w-auto sm:text-sm ${
                    isNetflix
                      ? "bg-[#E50914] text-white shadow-[0_8px_28px_rgba(229,9,20,0.35)] hover:bg-[#f6121d]"
                      : isZomato
                        ? "bg-gradient-to-r from-[#E23744] to-[#FF8A45] text-white shadow-[0_8px_28px_rgba(226,55,68,0.35)] hover:brightness-110"
                        : isFutureWork
                          ? "bg-gradient-to-r from-[#2678FF] via-[#27D9E8] to-[#8067FF] text-slate-950 shadow-[0_8px_28px_rgba(39,217,232,0.35)] hover:brightness-110"
                          : "bg-[#0C2340] text-[#FAF6EF] hover:bg-[#143763]"
                  }`}
                >
                  {primaryAction.icon}
                  {primaryAction.label}
                </Link>
              )}

              {secondaryAction.external ? (
                <a
                  href={secondaryAction.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all sm:w-auto sm:text-sm ${
                    isNetflix
                      ? "border-white/25 bg-[#171717] text-white hover:border-[#E50914] hover:bg-[#E50914]/15"
                      : isZomato
                        ? "border-white/25 bg-[#171717] text-white hover:border-[#FF8A45] hover:bg-[#E23744]/15"
                        : isFutureWork
                          ? "border-[#27D9E8]/40 bg-[#071426]/85 text-white hover:border-[#27D9E8] hover:bg-[#2678FF]/20"
                          : "border-[#D97724] bg-[#D97724] text-white hover:brightness-105"
                  }`}
                >
                  {secondaryAction.icon}
                  {secondaryAction.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={secondaryAction.href}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all sm:w-auto sm:text-sm ${
                    isNetflix
                      ? "border-white/25 bg-[#171717] text-white hover:border-[#E50914] hover:bg-[#E50914]/15"
                      : isZomato
                        ? "border-white/25 bg-[#171717] text-white hover:border-[#FF8A45] hover:bg-[#E23744]/15"
                        : isFutureWork
                          ? "border-[#27D9E8]/40 bg-[#071426]/85 text-white hover:border-[#27D9E8] hover:bg-[#2678FF]/20"
                          : "border-[#D97724] bg-[#D97724] text-white hover:brightness-105"
                  }`}
                >
                  {secondaryAction.icon}
                  {secondaryAction.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">{rightPanel}</div>
        </div>
      </div>
    </motion.article>
  );
}

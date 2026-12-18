"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  LineChart,
  ScatterChart,
  Globe2,
  Info,
  SlidersHorizontal,
} from "lucide-react";
import { DATA_LAB_MODELS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

type BarDatasetKey = keyof typeof DATA_LAB_MODELS.barDatasets;
type ScatterDomain = "All" | "Zomato" | "Work2030" | "Exoplanet";

export function DataLabSection() {
  const [barKey, setBarKey] = useState<BarDatasetKey>("zomato");
  const [activeTrendId, setActiveTrendId] = useState<string>("netflix-growth");
  const [hoveredTrendIdx, setHoveredTrendIdx] = useState<number | null>(5);
  const [scatterDomain, setScatterDomain] = useState<ScatterDomain>("All");
  const [hoveredScatterId, setHoveredScatterId] = useState<string | null>("z4");
  const [activeGeoId, setActiveGeoId] = useState<string>("metro-peak");

  const activeBarModel = DATA_LAB_MODELS.barDatasets[barKey];
  const barMax = Math.max(...activeBarModel.items.map((i) => i.value), 1);

  const activeSeries =
    DATA_LAB_MODELS.trendSeries.series.find((s) => s.id === activeTrendId) ??
    DATA_LAB_MODELS.trendSeries.series[0];

  const filteredScatter =
    scatterDomain === "All"
      ? DATA_LAB_MODELS.scatterSample.points
      : DATA_LAB_MODELS.scatterSample.points.filter(
          (p) => p.domain === scatterDomain
        );

  const activeScatterPoint =
    filteredScatter.find((p) => p.id === hoveredScatterId) ??
    filteredScatter[0];

  const activeGeo =
    DATA_LAB_MODELS.geoSegments.find((g) => g.id === activeGeoId) ??
    DATA_LAB_MODELS.geoSegments[0];

  // SVG coordinate helper for Line Graph (viewBox 0 0 560 220)
  const chartW = 560;
  const chartH = 220;
  const padX = 46;
  const padY = 26;
  const plotW = chartW - padX * 2;
  const plotH = chartH - padY * 2;

  const linePoints = activeSeries.points.map((pt, idx) => {
    const x =
      padX +
      (idx / Math.max(activeSeries.points.length - 1, 1)) * plotW;
    const y = padY + plotH - (pt.y / 105) * plotH;
    return { ...pt, svgX: x, svgY: y, idx };
  });

  const polylinePath = linePoints
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.svgX} ${p.svgY}`)
    .join(" ");

  const areaPath = `${polylinePath} L ${
    linePoints[linePoints.length - 1].svgX
  } ${padY + plotH} L ${linePoints[0].svgX} ${padY + plotH} Z`;

  return (
    <section id="data-lab" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="THE DATA LAB"
          title="Interactive Analytical Workbench"
          description="Explore verified findings and interactive statistical views across logistics, streaming media, AI workforce trends, and NASA exoplanet discovery."
        />

        {/* Verified Statistical Summary Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Zomato Delivery Records",
              value: "45,000+",
              sub: "~26 min avg · 4.63 rating",
              color: "#f43f5e",
            },
            {
              label: "Netflix Catalog Titles",
              value: "8,778",
              sub: "69.6% Movies · 30.4% TV",
              color: "#e50914",
            },
            {
              label: "NASA Confirmed Worlds",
              value: "5,000+",
              sub: "71%+ Transit · 7 Methods",
              color: "#22d3ee",
            },
            {
              label: "Work 2030 Job Records",
              value: "500+",
              sub: "4 Dashboards · 20+ KPIs",
              color: "#38bdf8",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl p-4 sm:p-5"
            >
              <div
                className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-white sm:text-sm">
                {stat.label}
              </div>
              <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Lab Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 1. Animated Bar Chart (Verified Project Metrics) */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  <BarChart3 className="h-4 w-4" />
                  Animated Bar Chart
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {activeBarModel.title}
                </h3>
              </div>

              <div className="inline-flex rounded-xl border border-sky-400/20 bg-[#04091a] p-1">
                {(
                  [
                    { key: "zomato", label: "Zomato" },
                    { key: "netflix", label: "Netflix" },
                    { key: "exoplanets", label: "NASA" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setBarKey(tab.key)}
                    className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                      barKey === tab.key
                        ? "bg-sky-500/25 text-sky-200"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-emerald-300">
              <Info className="h-3 w-3" />
              {activeBarModel.provenance}
            </div>

            <div className="mt-6 space-y-5">
              {activeBarModel.items.map((item) => {
                const widthPct = Math.max((item.value / barMax) * 100, 12);
                return (
                  <div key={item.label} className="group">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium text-slate-100">
                        {item.label}
                      </span>
                      <span
                        className="font-[family-name:var(--font-mono)] font-bold"
                        style={{ color: item.color }}
                      >
                        {item.value}
                        {activeBarModel.unit === "%" ? "%" : ` ${activeBarModel.unit}`}
                      </span>
                    </div>
                    <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-white/5 p-0.5">
                      <motion.div
                        key={`${barKey}-${item.label}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${widthPct}%` }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: item.color,
                          boxShadow: `0 0 18px ${item.color}66`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">{item.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Interactive Line Graph */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  <LineChart className="h-4 w-4" />
                  Interactive Line Graph
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {DATA_LAB_MODELS.trendSeries.title}
                </h3>
              </div>

              <div className="inline-flex rounded-xl border border-sky-400/20 bg-[#04091a] p-1">
                {DATA_LAB_MODELS.trendSeries.series.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveTrendId(s.id);
                      setHoveredTrendIdx(5);
                    }}
                    className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                      activeTrendId === s.id
                        ? "bg-sky-500/25 text-sky-200"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {s.id === "netflix-growth" ? "Netflix 2018 Peak" : "NASA Transit"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-amber-200">
              <Info className="h-3 w-3" />
              {DATA_LAB_MODELS.trendSeries.provenance}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#030714]/80 p-3">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-52 w-full"
                role="img"
                aria-label={activeSeries.label}
              >
                <defs>
                  <linearGradient id="labLineFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={activeSeries.color} stopOpacity="0.38" />
                    <stop offset="100%" stopColor={activeSeries.color} stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[25, 50, 75, 100].map((v) => {
                  const y = padY + plotH - (v / 105) * plotH;
                  return (
                    <g key={v}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={chartW - padX}
                        y2={y}
                        stroke="rgba(148,189,255,0.1)"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={padX - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748b"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {v}
                      </text>
                    </g>
                  );
                })}

                <path d={areaPath} fill="url(#labLineFill)" />
                <motion.path
                  key={activeSeries.id}
                  d={polylinePath}
                  fill="none"
                  stroke={activeSeries.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                />

                {linePoints.map((pt) => {
                  const isHovered = hoveredTrendIdx === pt.idx;
                  return (
                    <g
                      key={pt.x}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredTrendIdx(pt.idx)}
                      onClick={() => setHoveredTrendIdx(pt.idx)}
                    >
                      <circle
                        cx={pt.svgX}
                        cy={pt.svgY}
                        r={isHovered ? 8 : 5}
                        fill={isHovered ? "#ffffff" : activeSeries.color}
                        stroke={activeSeries.color}
                        strokeWidth={isHovered ? 3 : 2}
                      />
                      <text
                        x={pt.svgX}
                        y={chartH - 6}
                        textAnchor="middle"
                        fill={isHovered ? "#f8fafc" : "#94a3b8"}
                        fontSize="11"
                        fontFamily="monospace"
                      >
                        {pt.x}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {hoveredTrendIdx !== null && linePoints[hoveredTrendIdx] ? (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs">
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-white">
                    {linePoints[hoveredTrendIdx].x} · Value:{" "}
                    {linePoints[hoveredTrendIdx].y}
                  </span>
                  <span className="text-slate-300">
                    {linePoints[hoveredTrendIdx].milestone}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* 3. Interactive Scatter Plot */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-teal-300 uppercase">
                  <ScatterChart className="h-4 w-4" />
                  Interactive Scatter Explorer
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {DATA_LAB_MODELS.scatterSample.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-xl border border-sky-400/20 bg-[#04091a] p-1">
                <SlidersHorizontal className="mx-1.5 h-3.5 w-3.5 text-slate-400" />
                {(["All", "Zomato", "Work2030", "Exoplanet"] as const).map(
                  (dom) => (
                    <button
                      key={dom}
                      type="button"
                      onClick={() => setScatterDomain(dom)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                        scatterDomain === dom
                          ? "bg-teal-500/25 text-teal-200"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {dom}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-amber-200">
              <Info className="h-3 w-3" />
              {DATA_LAB_MODELS.scatterSample.provenance}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#030714]/80 p-3">
              <svg viewBox="0 0 540 230" className="h-56 w-full">
                {/* Axes */}
                <line
                  x1="44"
                  y1="192"
                  x2="510"
                  y2="192"
                  stroke="rgba(148,189,255,0.22)"
                />
                <line
                  x1="44"
                  y1="20"
                  x2="44"
                  y2="192"
                  stroke="rgba(148,189,255,0.22)"
                />
                <text
                  x="277"
                  y="218"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  Factor Intensity / Adoption Index →
                </text>
                <text
                  x="16"
                  y="108"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                  transform="rotate(-90 16 108)"
                >
                  Impact / Risk / Delay →
                </text>

                {filteredScatter.map((pt) => {
                  const cx = 44 + (pt.x / 100) * 450;
                  const cy = 192 - (pt.y / 100) * 160;
                  const active = activeScatterPoint?.id === pt.id;
                  return (
                    <g
                      key={pt.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredScatterId(pt.id)}
                      onClick={() => setHoveredScatterId(pt.id)}
                    >
                      {active ? (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={pt.size * 0.72 + 7}
                          fill="none"
                          stroke={pt.color}
                          strokeWidth="1.5"
                          strokeOpacity="0.65"
                        />
                      ) : null}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={pt.size * 0.55}
                        fill={pt.color}
                        fillOpacity={active ? 0.95 : 0.65}
                        stroke="#ffffff"
                        strokeWidth={active ? 2 : 0.75}
                      />
                    </g>
                  );
                })}
              </svg>

              {activeScatterPoint ? (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs">
                  <div>
                    <span
                      className="mr-2 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: activeScatterPoint.color }}
                    />
                    <span className="font-semibold text-white">
                      {activeScatterPoint.label}
                    </span>
                    <span className="ml-2 font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                      [{activeScatterPoint.domain}]
                    </span>
                  </div>
                  <span className="text-cyan-200">
                    {activeScatterPoint.detail}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* 4. Geographic & Telemetry Footprint Visualization */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Globe2 className="h-4 w-4" />
              Geographic &amp; Telemetry Distribution
            </div>
            <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              Analytical Domain Footprint
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Select any regional or astronomical telemetry beacon to inspect verified findings
            </p>

            <div className="mt-4 relative overflow-hidden rounded-2xl border border-white/10 bg-[#030714]/90 p-3">
              {/* Stylized Vector Coordinate Grid + Continental Silhouettes */}
              <svg viewBox="0 0 600 280" className="h-56 w-full">
                {/* Lat/Long Precision Lines */}
                {[56, 112, 168, 224].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="600"
                    y2={y}
                    stroke="rgba(56,189,248,0.08)"
                  />
                ))}
                {[100, 200, 300, 400, 500].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="280"
                    stroke="rgba(56,189,248,0.08)"
                  />
                ))}

                {/* Abstract World Continents (Stylized Data Polygons) */}
                <path
                  d="M65,70 L145,55 L175,90 L150,135 L100,135 L75,105 Z M130,145 L175,155 L188,215 L155,245 L132,200 Z M255,58 L335,52 L355,98 L300,115 L260,92 Z M265,120 L335,125 L350,195 L305,230 L272,185 Z M360,65 L495,58 L525,115 L465,158 L415,168 L370,125 Z M475,180 L535,185 L545,228 L488,232 Z"
                  fill="rgba(56, 189, 248, 0.08)"
                  stroke="rgba(56, 189, 248, 0.22)"
                  strokeWidth="1"
                />

                {DATA_LAB_MODELS.geoSegments.map((seg) => {
                  const cx = (seg.coords.x / 100) * 600;
                  const cy = (seg.coords.y / 100) * 280;
                  const active = seg.id === activeGeo.id;
                  return (
                    <g
                      key={seg.id}
                      className="cursor-pointer"
                      onClick={() => setActiveGeoId(seg.id)}
                    >
                      {active ? (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="18"
                          fill={seg.accent}
                          fillOpacity="0.18"
                          stroke={seg.accent}
                          strokeWidth="1.5"
                        />
                      ) : null}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={active ? 7 : 5}
                        fill={seg.accent}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {DATA_LAB_MODELS.geoSegments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setActiveGeoId(seg.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] transition-all ${
                      seg.id === activeGeo.id
                        ? "border-white/35 bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                    }`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: seg.accent }}
                    />
                    {seg.project.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                  {activeGeo.region}
                </span>
                <span
                  className="font-[family-name:var(--font-mono)] text-xs font-bold"
                  style={{ color: activeGeo.accent }}
                >
                  {activeGeo.metric}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-300/85">
                {activeGeo.subMetric}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Clock, Compass, Sparkles } from "lucide-react";
import {
  DAILY_RHYTHM_PHASES,
  TIME_WELL_SPENT_CONFIG,
  getPhaseForHour,
} from "@/data/timeWellSpent";
import { useMotionConfig } from "@/hooks/useMotionConfig";

const TimeClock3DCanvas = dynamic(
  () =>
    import("@/components/three/TimeClock3DCanvas").then(
      (mod) => mod.TimeClock3DCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border-4 border-[#0C2340]/20 bg-[#5FA8D3]/15" />
      </div>
    ),
  }
);

interface InteractiveTimeClockProps {
  compact?: boolean;
}

export function InteractiveTimeClock({ compact = false }: InteractiveTimeClockProps) {
  const [selectedHour, setSelectedHour] = useState<number>(10);
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();

  const activePhase = getPhaseForHour(selectedHour);
  const formattedHour = `${selectedHour.toString().padStart(2, "0")}:00`;

  return (
    <div
      className={`rounded-3xl border border-[#0C2340]/15 bg-[#FAF6EF] text-[#0C2340] shadow-[0_16px_45px_rgba(12,35,64,0.12)] ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0C2340]/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0C2340] text-[#FAF6EF]">
            <Clock className="h-4 w-4" />
          </span>
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.18em] text-[#D97724] uppercase">
              24-Hour Interactive Clock
            </div>
            <div className="text-xs font-semibold text-[#0C2340]/80">
              Hover or select any hour marker ({formattedHour})
            </div>
          </div>
        </div>

        <span
          className="rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-white"
          style={{ backgroundColor: activePhase.color }}
        >
          {activePhase.hoursLabel} · {activePhase.title}
        </span>
      </div>

      <div
        className={`mt-4 grid gap-5 ${
          compact ? "lg:grid-cols-1" : "lg:grid-cols-12 lg:items-center"
        }`}
      >
        {/* 3D Clock Canvas */}
        <div
          className={`relative overflow-hidden rounded-2xl border border-[#0C2340]/10 bg-[radial-gradient(circle_at_center,#ffffff_0%,#F3ECE0_100%)] ${
            compact
              ? "h-[250px] sm:h-[280px]"
              : "h-[310px] sm:h-[360px] lg:col-span-6"
          }`}
        >
          {webglSupported ? (
            <TimeClock3DCanvas
              selectedHour={selectedHour}
              onSelectHour={setSelectedHour}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center">
              <div>
                <Compass className="mx-auto h-10 w-10 text-[#0C2340]" />
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0C2340]">
                  {formattedHour} · {activePhase.title}
                </p>
              </div>
            </div>
          )}

          {/* Floating Hour Readout Pill */}
          <div className="pointer-events-none absolute top-3 left-3 rounded-xl border border-[#0C2340]/15 bg-[#FAF6EF]/90 px-3 py-1.5 backdrop-blur-sm">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0C2340]">
              {formattedHour}
            </span>
          </div>
        </div>

        {/* Right / Bottom Telemetry & 24-Hour Scrubber */}
        <div className={compact ? "space-y-4" : "space-y-5 lg:col-span-6"}>
          {/* Active Phase Info Card */}
          <div className="rounded-2xl border border-[#0C2340]/12 bg-white/85 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-[#D97724] uppercase">
                {activePhase.hoursLabel} · {activePhase.title}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#0C2340]/65">
                Hour {formattedHour}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#0C2340]/85 sm:text-sm">
              {activePhase.summary}
            </p>

            {/* Dominant Activity Groups */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {activePhase.dominantActivities.map((act) => {
                const group = TIME_WELL_SPENT_CONFIG.activityGroups.find(
                  (g) => g.name === act
                );
                return (
                  <span
                    key={act}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2340]/15 bg-[#FAF6EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0C2340]"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: group?.color ?? "#5FA8D3" }}
                    />
                    {act}
                  </span>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-[#D97724]/25 bg-[#D97724]/8 p-3 text-xs text-[#0C2340]">
              <span className="inline-flex items-center gap-1 font-bold text-[#D97724]">
                <Sparkles className="h-3.5 w-3.5" />
                Verified Finding:
              </span>{" "}
              {activePhase.verifiedHighlight}
            </div>
          </div>

          {/* 5 Phase Quick Selectors */}
          <div className="flex flex-wrap gap-1.5">
            {DAILY_RHYTHM_PHASES.map((phase) => {
              const active = phase.id === activePhase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onMouseEnter={() => setSelectedHour(phase.startHour)}
                  onClick={() => setSelectedHour(phase.startHour)}
                  className={`rounded-lg px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-bold transition-all ${
                    active
                      ? "bg-[#0C2340] text-[#FAF6EF] shadow-sm"
                      : "border border-[#0C2340]/15 bg-white/70 text-[#0C2340]/75 hover:border-[#D97724]/60 hover:text-[#0C2340]"
                  }`}
                >
                  {phase.hoursLabel}
                </button>
              );
            })}
          </div>

          {/* 24-Hour Precision Marker Grid */}
          <div>
            <div className="mb-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-wider text-[#0C2340]/60 uppercase">
              24-Hour Markers (Hover to Inspect)
            </div>
            <div className="grid grid-cols-12 gap-1">
              {Array.from({ length: 24 }, (_, h) => {
                const isSelected = h === selectedHour;
                const phase = getPhaseForHour(h);
                return (
                  <button
                    key={h}
                    type="button"
                    onMouseEnter={() => setSelectedHour(h)}
                    onClick={() => setSelectedHour(h)}
                    aria-label={`Inspect hour ${h.toString().padStart(2, "0")}:00`}
                    className={`rounded-md py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold transition-all ${
                      isSelected
                        ? "bg-[#D97724] text-white shadow-sm"
                        : "border border-[#0C2340]/10 bg-white/70 text-[#0C2340]/75 hover:bg-[#5FA8D3]/20"
                    }`}
                    style={
                      !isSelected
                        ? { borderBottomWidth: 2, borderBottomColor: phase.color }
                        : undefined
                    }
                  >
                    {h.toString().padStart(2, "0")}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

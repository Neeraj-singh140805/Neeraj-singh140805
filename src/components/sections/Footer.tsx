"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-sky-400/15 bg-[#02050e]/90 py-10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
            {SITE_CONFIG.name} · {SITE_CONFIG.concept}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            &ldquo;{SITE_CONFIG.closingPhilosophy}&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
          <a href="#about" className="hover:text-cyan-300">
            About
          </a>
          <a href="#skills" className="hover:text-cyan-300">
            Toolkit
          </a>
          <a href="#projects" className="hover:text-cyan-300">
            Projects
          </a>
          <a href="#data-lab" className="hover:text-cyan-300">
            Data Lab
          </a>
          <a href="#achievements" className="hover:text-cyan-300">
            Credentials
          </a>
          <a href="#contact" className="hover:text-cyan-300">
            Contact
          </a>
        </div>

        <a
          href="#hero"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/25 bg-sky-500/10 text-sky-300 transition-all hover:border-cyan-300/60 hover:bg-sky-500/20 hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

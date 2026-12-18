"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Download, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_ITEMS = [
  { id: "hero", label: "Universe" },
  { id: "about", label: "About" },
  { id: "skills", label: "Toolkit" },
  { id: "projects", label: "Projects" },
  { id: "data-lab", label: "Data Lab" },
  { id: "achievements", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-sky-400/15 bg-[#030611]/80 py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Neeraj Singh — The Data Universe Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-gradient-to-br from-sky-500/20 to-teal-400/20 shadow-[0_0_20px_rgba(56,189,248,0.2)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-cyan-300" />
          </span>
          <div className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-sm font-bold tracking-wider text-white">
              NEERAJ SINGH
            </span>
            <span className="block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-cyan-300/80 uppercase">
              THE DATA UNIVERSE
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-sky-400/15 bg-[#070d1f]/70 p-1.5 backdrop-blur-md lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? "bg-sky-400/20 text-sky-200 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]"
                    : "text-slate-300/80 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <MagneticButton
            href={SITE_CONFIG.resumeUrl}
            download="Neeraj_Singh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-400/25 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.28)]"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-[#070d1f]/80 text-slate-200 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-b border-sky-400/20 bg-[#030611]/95 px-4 pt-3 pb-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  activeId === item.id
                    ? "bg-sky-500/20 text-sky-200"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.resumeUrl}
              download="Neeraj_Singh_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

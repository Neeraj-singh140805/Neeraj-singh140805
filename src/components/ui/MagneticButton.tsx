"use client";

import React, { useRef, useState } from "react";
import { useMotionConfig } from "@/hooks/useMotionConfig";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { reducedMotion, isMobile } = useMotionConfig();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * 0.18,
      y: (e.clientY - cy) * 0.18,
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 0.12s ease-out",
  };

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className="inline-block"
      >
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className="inline-block"
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>
    </div>
  );
}

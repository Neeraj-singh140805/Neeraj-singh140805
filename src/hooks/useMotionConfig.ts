"use client";

import { useEffect, useState } from "react";

export interface MotionConfigState {
  reducedMotion: boolean;
  isMobile: boolean;
  isTablet: boolean;
  webglSupported: boolean;
}

export function useMotionConfig(): MotionConfigState {
  const [state, setState] = useState<MotionConfigState>({
    reducedMotion: false,
    isMobile: false,
    isTablet: false,
    webglSupported: true,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkWebGL = () => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
      } catch {
        return false;
      }
    };

    const update = () => {
      const w = window.innerWidth;
      setState({
        reducedMotion: mediaQuery.matches,
        isMobile: w < 768,
        isTablet: w >= 768 && w < 1024,
        webglSupported: checkWebGL(),
      });
    };

    update();
    mediaQuery.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      mediaQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return state;
}

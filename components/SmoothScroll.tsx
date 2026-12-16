"use client";

import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useEffect, type ReactNode } from "react";

/** Lenis smooth scrolling + reduced-motion handling + top scroll progress bar. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        style={{
          scaleX,
          transformOrigin: "0 50%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "var(--accent)",
          zIndex: 50,
        }}
      />
      {children}
    </MotionConfig>
  );
}

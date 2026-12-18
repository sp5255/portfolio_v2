"use client";

import { animate, motion, useInView, type Variants } from "motion/react";

import { Ref, useEffect, useRef, useState, type ReactNode } from "react";
import { useAnimationReady } from "./landing-animation/AnimationProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

const VIEWPORT = {
  once: true,
  margin: "0px 0px -12% 0px",
} as const;

type Tag = "div" | "article" | "section" | "p" | "span";

/**
 * Fade + rise when scrolled into view.
 * Waits for landing animation to finish.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
  id?: string;
}) {
  const { ready } = useAnimationReady();

  const ref = useRef<HTMLElement>(null);

  const inView = useInView(ref, VIEWPORT);

  const M = motion[as] as typeof motion.div;

  return (
    <M
      ref={ref as Ref<HTMLDivElement> | undefined}
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      animate={ready && inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: 0.8,
        delay,
        ease: EASE,
      }}
    >
      {children}
    </M>
  );
}

/**
 * Headline revealed line-by-line through a clipping mask.
 */
export function RevealLines({
  lines,
  as = "h2",
  className,
  delay = 0,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}) {
  const { ready } = useAnimationReady();

  const ref = useRef<HTMLHeadingElement>(null);

  const inView = useInView(ref, VIEWPORT);

  const H = motion[as];

  return (
    <H
      ref={ref}
      className={className}
      initial="hidden"
      animate={ready && inView ? "show" : "hidden"}
      transition={{
        staggerChildren: 0.11,
        delayChildren: delay,
      }}
    >
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            style={{ display: "block" }}
            variants={{
              hidden: { y: "110%", rotate: 2 },
              show: { y: "0%", rotate: 0 },
            }}
            transition={{
              duration: 0.9,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </H>
  );
}

const groupVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE,
    },
  },
};

/**
 * Container whose StaggerItem descendants animate in sequence.
 */
export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const { ready } = useAnimationReady();

  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref, VIEWPORT);

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={groupVariants(stagger, delay)}
      initial="hidden"
      animate={ready && inView ? "show" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
}) {
  const M = motion[as] as typeof motion.div;

  return (
    <M className={className} variants={itemVariants}>
      {children}
    </M>
  );
}

/**
 * Progress bar that fills when in view.
 */
export function FillBar({ pct, delay = 0 }: { pct: number; delay?: number }) {
  const { ready } = useAnimationReady();

  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref, VIEWPORT);

  return (
    <div className="bar" ref={ref}>
      <motion.i
        initial={{ width: "0%" }}
        animate={{
          width: ready && inView ? `${pct}%` : "0%",
        }}
        transition={{
          duration: 1.4,
          delay,
          ease: EASE,
        }}
      />
    </div>
  );
}

/**
 * Number that counts up from 0 when in view.
 */
export function Counter({
  to,
  decimals = 0,
  duration = 1.6,
}: {
  to: number;
  decimals?: number;
  duration?: number;
}) {
  const { ready } = useAnimationReady();

  const ref = useRef<HTMLSpanElement>(null);

  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -10% 0px",
  });

  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!ready || !inView) return;

    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });

    return () => controls.stop();
  }, [ready, inView, to, duration]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}

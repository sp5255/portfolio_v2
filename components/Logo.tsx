"use client";

/**
 * Brand / name logo animated with anime.js.
 *
 * This is a stand-in built with the same library so it works out of the box.
 * To use your old portfolio's animation, replace the body of `play()` below
 * with your original anime.js timeline (the `chars` NodeList is the set of
 * letter spans you can target).
 */
import { createTimeline, stagger } from "animejs";
import { useCallback, useEffect, useRef } from "react";

const PARTS: { text: string; accent?: boolean }[] = [
  { text: "SACHIN" },
  { text: "_", accent: true },
  { text: " / PUNDIR" },
  
];

export default function Logo() {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const runRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  const play = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    runRef.current?.revert();

    const chars = root.querySelectorAll<HTMLElement>("[data-char]");
    const caret = root.querySelector<HTMLElement>("[data-caret]");

    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(chars, {
      opacity: [0, 1],
      translateY: ["70%", "0%"],
      rotate: [8, 0],
      filter: ["blur(6px)", "blur(0px)"],
      duration: 900,
      delay: stagger(55),
    });
    if (caret) {
      // the "_" does a quick scale pop then keeps a terminal-cursor blink
      tl.add(
        caret,
        { scale: [1, 1.5, 1], duration: 500, ease: "outBack" },
        "-=500",
      );
    }
    runRef.current = tl;
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      root
        .querySelectorAll<HTMLElement>("[data-char]")
        .forEach((c) => (c.style.opacity = "1"));
      return;
    }
    play();
    return () => {
      runRef.current?.revert();
    };
  }, [play]);

  let idx = 0;
  return (
    <a
      ref={rootRef}
      href="#top"
      className="brand tracking-wider"
      aria-label="Sachin_ / Pundir"
      onMouseEnter={play}
    >
      {PARTS.map((part, pi) =>
        part.text.split("").map((ch) => {
          const key = `${pi}-${idx++}`;
          return (
            <span
              key={key}
              data-char
              {...(part.accent ? { "data-caret": true } : {})}
              className={part.accent ? "accent" : undefined}
              style={{
                display: "inline-block",
                opacity: 0,
                whiteSpace: "pre",
              }}
              aria-hidden
            >
              {ch}
            </span>
          );
        }),
      )}
    </a>
  );
}

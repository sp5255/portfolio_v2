"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

import { useAnimationReady } from "./AnimationProvider";
import LandingLoader from "./LandingLoader";

export default function LandingAnimation() {
  const { ready, setReady } = useAnimationReady();

  useEffect(() => {
    if (ready) return;

    if (window && window.scrollY !== 0) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="landing-loader"
          className="fixed inset-0 z-9999 bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          //   transition={{
          //     duration: 0,
          //     ease: "easeInOut",
          //   }}
        >
          <LandingLoader handleLoadingApp={() => setReady(true)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

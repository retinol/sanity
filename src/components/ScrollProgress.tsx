"use client";

import { motion, useScroll, useSpring } from "motion/react";

// Thin progress bar pinned to the top of the viewport that fills as you scroll.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400"
    />
  );
}

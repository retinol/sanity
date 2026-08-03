"use client";

import { motion, type Variants } from "framer-motion";

export type AnimatedSectionData = {
  _id: string;
  title: string;
  body?: string;
  animationType: "fade" | "slide" | "scale" | "stagger";
  duration?: number;
  delay?: number;
};

// Maps an animationType chosen in Sanity to a Framer Motion variant.
function buildVariants(
  type: AnimatedSectionData["animationType"],
  duration: number,
  delay: number,
): Variants {
  const transition = { duration, delay, ease: "easeOut" as const };

  switch (type) {
    case "slide":
      return {
        hidden: { opacity: 0, y: 60 },
        visible: { opacity: 1, y: 0, transition },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition },
      };
    case "stagger":
      return {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren: delay },
        },
      };
    case "fade":
    default:
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition },
      };
  }
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function AnimatedSection({ section }: { section: AnimatedSectionData }) {
  const duration = section.duration ?? 0.6;
  const delay = section.delay ?? 0;
  const variants = buildVariants(section.animationType, duration, delay);
  const isStagger = section.animationType === "stagger";

  return (
    <motion.section
      className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-24"
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {section.title}
      </h2>

      {section.body ? (
        isStagger ? (
          <p className="mt-6 flex flex-wrap gap-x-2 text-lg text-neutral-300">
            {section.body.split(/\s+/).map((word, i) => (
              <motion.span key={i} variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </p>
        ) : (
          <p className="mt-6 text-lg leading-relaxed text-neutral-300">
            {section.body}
          </p>
        )
      ) : null}

      <span className="mt-8 text-sm font-medium uppercase tracking-widest text-neutral-500">
        {section.animationType}
      </span>
    </motion.section>
  );
}

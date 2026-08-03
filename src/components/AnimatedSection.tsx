"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";

export type AnimationType =
  | "fade"
  | "slide"
  | "scale"
  | "stagger"
  | "staggerChars"
  | "blur"
  | "parallax"
  | "mask"
  | "card3d"
  | "marquee";

export type AnimatedSectionData = {
  _id: string;
  title: string;
  body?: string;
  animationType: AnimationType;
  duration?: number;
  delay?: number;
  intensity?: number;
};

const sectionClass =
  "mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-24";

function Label({ type }: { type: AnimationType }) {
  return (
    <span className="mt-8 text-sm font-medium uppercase tracking-widest text-neutral-500">
      {type}
    </span>
  );
}

// ---- Variant-based effects (revealed once on enter) ------------------------

function buildVariants(
  type: AnimationType,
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
    case "mask":
      return {
        hidden: { clipPath: "inset(0 100% 0 0)" },
        visible: {
          clipPath: "inset(0 0% 0 0)",
          transition: { ...transition, ease: [0.77, 0, 0.175, 1] },
        },
      };
    case "card3d":
      return {
        hidden: { opacity: 0, rotateX: 45, y: 40 },
        visible: { opacity: 1, rotateX: 0, y: 0, transition },
      };
    case "fade":
    default:
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition },
      };
  }
}

function VariantSection({ section }: { section: AnimatedSectionData }) {
  const duration = section.duration ?? 1.2;
  const delay = section.delay ?? 0;
  const variants = buildVariants(section.animationType, duration, delay);
  const is3d = section.animationType === "card3d";
  const isMask = section.animationType === "mask";

  return (
    <motion.section
      className={sectionClass}
      style={is3d ? { perspective: 1000 } : undefined}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <h2
        className={`text-4xl font-bold tracking-tight sm:text-5xl ${
          isMask ? "inline-block" : ""
        }`}
      >
        {section.title}
      </h2>
      {section.body ? (
        <p className="mt-6 text-lg leading-relaxed text-neutral-300">
          {section.body}
        </p>
      ) : null}
      <Label type={section.animationType} />
    </motion.section>
  );
}

// ---- Word / character stagger ----------------------------------------------

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function StaggerSection({
  section,
  unit,
}: {
  section: AnimatedSectionData;
  unit: "word" | "char";
}) {
  const delay = section.delay ?? 0;
  const text = section.body || section.title;
  const pieces = unit === "word" ? text.split(/\s+/) : Array.from(text);

  return (
    <motion.section
      className={sectionClass}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        visible: {
          transition: {
            staggerChildren: unit === "word" ? 0.12 : 0.045,
            delayChildren: delay,
          },
        },
      }}
    >
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {section.title}
      </h2>
      <p className="mt-6 flex flex-wrap text-lg text-neutral-300">
        {pieces.map((piece, i) => (
          <motion.span
            key={i}
            variants={itemVariants}
            className={unit === "word" ? "mr-2" : "whitespace-pre"}
          >
            {piece}
          </motion.span>
        ))}
      </p>
      <Label type={section.animationType} />
    </motion.section>
  );
}

// ---- Blur → sharp, word by word, driven by scroll progress -----------------

function BlurWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each word sharpens over its own slice of the scroll range. Words share
  // most of the range and overlap, so the whole line clears gradually.
  const start = (index / total) * 0.7;
  const end = start + 0.3;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const blur = useTransform(progress, [start, end], [8, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  return (
    <motion.span style={{ opacity, filter }} className="mr-2">
      {word}
    </motion.span>
  );
}

function BlurSection({ section }: { section: AnimatedSectionData }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // Wider scroll window => the blur→sharp reveal plays out over more scroll.
    offset: ["start 0.95", "start 0.05"],
  });
  const words = (section.body || section.title).split(/\s+/);

  return (
    <section ref={ref} className={sectionClass}>
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {section.title}
      </h2>
      <p className="mt-6 flex flex-wrap text-2xl leading-relaxed text-neutral-100">
        {words.map((word, i) => (
          <BlurWord
            key={i}
            word={word}
            index={i}
            total={words.length}
            progress={scrollYProgress}
          />
        ))}
      </p>
      <Label type={section.animationType} />
    </section>
  );
}

// ---- Parallax: layers move at different speeds vs scroll -------------------

function ParallaxSection({ section }: { section: AnimatedSectionData }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const amp = 120 * (section.intensity ?? 0.5);
  const yTitle = useTransform(scrollYProgress, [0, 1], [amp, -amp]);
  const yBody = useTransform(scrollYProgress, [0, 1], [amp * 0.4, -amp * 0.4]);

  return (
    <section
      ref={ref}
      className={`${sectionClass} overflow-hidden`}
    >
      <motion.h2
        style={{ y: yTitle }}
        className="text-5xl font-black tracking-tight sm:text-6xl"
      >
        {section.title}
      </motion.h2>
      {section.body ? (
        <motion.p
          style={{ y: yBody }}
          className="mt-6 text-lg leading-relaxed text-neutral-300"
        >
          {section.body}
        </motion.p>
      ) : null}
      <Label type={section.animationType} />
    </section>
  );
}

// ---- Marquee: infinite looping strip ---------------------------------------

function MarqueeSection({ section }: { section: AnimatedSectionData }) {
  const speed = 32 - 18 * (section.intensity ?? 0.5); // seconds per loop; higher intensity = faster
  const text = section.title;

  return (
    <section className="flex min-h-[40vh] flex-col justify-center overflow-hidden py-24">
      <motion.div
        className="flex whitespace-nowrap text-6xl font-black tracking-tight text-neutral-100 sm:text-8xl"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="mr-12">
            {text}
          </span>
        ))}
      </motion.div>
      {section.body ? (
        <p className="mx-auto mt-6 max-w-3xl px-6 text-lg text-neutral-400">
          {section.body}
        </p>
      ) : null}
      <span className="mx-auto mt-4 max-w-3xl px-6 text-sm font-medium uppercase tracking-widest text-neutral-500">
        {section.animationType}
      </span>
    </section>
  );
}

// ---- Dispatcher ------------------------------------------------------------

export function AnimatedSection({ section }: { section: AnimatedSectionData }) {
  switch (section.animationType) {
    case "stagger":
      return <StaggerSection section={section} unit="word" />;
    case "staggerChars":
      return <StaggerSection section={section} unit="char" />;
    case "blur":
      return <BlurSection section={section} />;
    case "parallax":
      return <ParallaxSection section={section} />;
    case "marquee":
      return <MarqueeSection section={section} />;
    case "fade":
    case "slide":
    case "scale":
    case "mask":
    case "card3d":
    default:
      return <VariantSection section={section} />;
  }
}

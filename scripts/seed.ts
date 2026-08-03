/**
 * Seeds a few demo `animatedSection` documents into the Sanity dataset.
 *
 * Requires a write token (SANITY_API_TOKEN) — create one at
 * https://manage.sanity.io -> API -> Tokens (Editor role).
 *
 * Usage: pnpm seed
 */
import { createClient } from "@sanity/client";
import { config as loadEnv } from "dotenv";

// Load .env then .env.local (local overrides win).
loadEnv({ path: ".env" });
loadEnv({ path: ".env.local", override: true });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01";

if (!projectId || !dataset) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET.",
  );
}
if (!token) {
  throw new Error(
    "Missing SANITY_API_TOKEN (needs write access). See scripts/seed.ts header.",
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

type SeedSection = {
  _id: string;
  _type: "animatedSection";
  title: string;
  body?: string;
  animationType: string;
  duration?: number;
  delay?: number;
  intensity?: number;
  order: number;
};

const sections: SeedSection[] = [
  {
    _id: "seed-section-fade",
    _type: "animatedSection",
    title: "Fade into view",
    body: "This block simply fades in as it enters the viewport. The simplest, most versatile motion.",
    animationType: "fade",
    duration: 0.8,
    delay: 0,
    order: 1,
  },
  {
    _id: "seed-section-slide",
    _type: "animatedSection",
    title: "Slide up from below",
    body: "Content that rises into place feels grounded and intentional. Duration and delay come straight from the CMS.",
    animationType: "slide",
    duration: 0.7,
    delay: 0.1,
    order: 2,
  },
  {
    _id: "seed-section-scale",
    _type: "animatedSection",
    title: "Scale in for emphasis",
    body: "A subtle zoom draws the eye to key moments without being loud.",
    animationType: "scale",
    duration: 0.6,
    delay: 0,
    order: 3,
  },
  {
    _id: "seed-section-stagger",
    _type: "animatedSection",
    title: "Stagger the words",
    body: "Each word animates in sequence to create a lively, reading-along rhythm across the line.",
    animationType: "stagger",
    duration: 0.5,
    delay: 0.05,
    order: 4,
  },
  {
    _id: "seed-section-stagger-chars",
    _type: "animatedSection",
    title: "Character by character",
    body: "Letters cascade into place for a tactile, typewriter-meets-motion feel.",
    animationType: "staggerChars",
    duration: 0.4,
    delay: 0,
    intensity: 0.5,
    order: 5,
  },
  {
    _id: "seed-section-blur",
    _type: "animatedSection",
    title: "Blur into focus",
    body: "Each word sharpens from a dreamy blur as you scroll, guiding the eye word by word through the line.",
    animationType: "blur",
    intensity: 0.7,
    order: 6,
  },
  {
    _id: "seed-section-parallax",
    _type: "animatedSection",
    title: "Depth through parallax",
    body: "The heading and body drift at different speeds against the scroll, giving the layout a sense of layered depth.",
    animationType: "parallax",
    intensity: 0.6,
    order: 7,
  },
  {
    _id: "seed-section-mask",
    _type: "animatedSection",
    title: "Wiped into view",
    body: "A clip-path mask sweeps across to reveal the heading like a curtain pull.",
    animationType: "mask",
    duration: 0.9,
    delay: 0,
    intensity: 0.5,
    order: 8,
  },
  {
    _id: "seed-section-card3d",
    _type: "animatedSection",
    title: "3D card rotate",
    body: "The whole section tilts up out of the page in 3D space as it enters the viewport.",
    animationType: "card3d",
    duration: 0.8,
    delay: 0,
    intensity: 0.6,
    order: 9,
  },
  {
    _id: "seed-section-marquee",
    _type: "animatedSection",
    title: "ENDLESS MOTION",
    body: "A looping marquee keeps the energy going — speed is driven by intensity from the CMS.",
    animationType: "marquee",
    intensity: 0.5,
    order: 10,
  },
];

async function run() {
  const tx = client.transaction();
  for (const doc of sections) {
    // createOrReplace keeps re-runs idempotent (fixed _id per section).
    tx.createOrReplace(doc);
  }
  await tx.commit();
  console.log(`Seeded ${sections.length} animatedSection documents.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

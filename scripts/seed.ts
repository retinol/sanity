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

const sections = [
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

import { client } from "@/sanity/client";
import {
  AnimatedSection,
  type AnimatedSectionData,
} from "@/components/AnimatedSection";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";

const SECTIONS_QUERY = `*[_type == "animatedSection"] | order(order asc){
  _id, title, body, animationType, duration, delay, intensity
}`;

// Render at request time so the build never depends on CMS availability and
// published content always shows up without a rebuild.
export const dynamic = "force-dynamic";

async function getSections(): Promise<AnimatedSectionData[]> {
  try {
    return await client.fetch<AnimatedSectionData[]>(SECTIONS_QUERY);
  } catch (err) {
    // Don't crash the page if the CMS is briefly unreachable — show empty state.
    console.error("Failed to fetch sections from Sanity:", err);
    return [];
  }
}

export default async function Home() {
  const sections = await getSections();

  return (
    <SmoothScroll>
      <ScrollProgress />
      <main>
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-24">
        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
          Sanity × Motion
        </h1>
        <p className="mt-6 text-lg text-neutral-400">
          Scroll down — every section below is authored in Sanity Studio, and
          its animation is driven by CMS content. Edit at{" "}
          <a className="underline" href="/studio">
            /studio
          </a>
          .
        </p>
      </section>

      {sections.length === 0 ? (
        <section className="mx-auto max-w-3xl px-6 py-24 text-neutral-400">
          No sections yet. Add some in{" "}
          <a className="underline" href="/studio">
            /studio
          </a>{" "}
          or run <code className="text-neutral-200">pnpm seed</code>.
        </section>
      ) : (
        sections.map((section) => (
          <AnimatedSection key={section._id} section={section} />
        ))
      )}
      </main>
    </SmoothScroll>
  );
}

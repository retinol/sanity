"use client";

import { ReactLenis } from "lenis/react";

// Wraps the page in Lenis for buttery smooth-scroll, which makes the
// scroll-linked effects (blur, parallax) feel far more premium.
// Only used around the marketing page — NOT the Studio route.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}

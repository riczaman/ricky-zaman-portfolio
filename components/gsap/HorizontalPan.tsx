"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pins the section and converts vertical scroll into a horizontal
 * pan across the track. Collapses to a native horizontal scroller
 * under reduced motion.
 */
export default function HorizontalPan({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapEl = wrap.current;
    const trackEl = track.current;
    if (!wrapEl || !trackEl) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      trackEl.style.overflowX = "auto";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(trackEl, {
        x: () => -(trackEl.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: wrapEl,
          start: "top top",
          end: () => `+=${trackEl.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, wrapEl);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className={`relative overflow-hidden ${className ?? ""}`}>
      <div ref={track} className="flex min-h-[100dvh] items-center">
        {children}
      </div>
    </section>
  );
}

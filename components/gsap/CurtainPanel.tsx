"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CurtainPanelProps = {
  gradient?: "grad-current" | "grad-depth" | "grad-signal" | "grad-bloom";
  parallax?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/**
 * A vivid gradient block that unveils with a curtain wipe when it
 * enters the viewport, and optionally drifts vertically for parallax
 * depth while scrolling past.
 */
export default function CurtainPanel({
  gradient,
  parallax = false,
  className,
  children,
}: CurtainPanelProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      el.classList.add("is-visible");
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 78%",
        once: true,
        onEnter: () => el.classList.add("is-visible"),
      });

      if (parallax) {
        gsap.fromTo(
          el,
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={ref} className={`curtain ${gradient ?? ""} ${className ?? ""}`}>
      {children}
    </div>
  );
}

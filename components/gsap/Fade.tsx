"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FadeProps = {
  className?: string;
  delay?: number;
  y?: number;
  children: React.ReactNode;
};

/** Fades content up into place when it enters the viewport. */
export default function Fade({
  className,
  delay = 0,
  y = 28,
  children,
}: FadeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        autoAlpha: 0,
        y,
        duration: 1,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

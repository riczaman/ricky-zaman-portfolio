"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** Counts a stat up from zero the first time it scrolls into view. */
export default function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const state = { v: 0 };
    const tween = gsap.to(state, {
      v: value,
      duration: 1.6,
      ease: "power3.out",
      snap: { v: 1 },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
      },
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

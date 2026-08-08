"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { techMarqueeItems } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const gradients = ["grad-current", "grad-depth", "grad-signal", "grad-bloom"];

function MarqueeRun() {
  return (
    <span className="marquee__text flex items-center">
      {techMarqueeItems.map((item, i) => (
        <span key={item} className="flex items-center">
          <span className="px-6 text-[15px] font-semibold uppercase tracking-[0.08em] md:px-8 md:text-lg">
            {item}
          </span>
          <span
            className={`${gradients[i % gradients.length]} inline-block h-2.5 w-2.5`}
            aria-hidden="true"
          />
        </span>
      ))}
    </span>
  );
}

/** Endless tech strip that drifts slowly and speeds up with scroll velocity. */
export default function TechMarquee() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const track = el?.querySelector<HTMLElement>(".marquee__track");
    if (!el || !track) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 26,
        repeat: -1,
      });
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 1200, 3);
          gsap.to(tween, { timeScale: boost, duration: 0.4, overwrite: true });
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="marquee border-y border-ink/10 py-5"
      aria-hidden="true"
    >
      <div className="marquee__track">
        <MarqueeRun />
        <MarqueeRun />
      </div>
    </div>
  );
}

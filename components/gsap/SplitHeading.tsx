"use client";

import { createElement, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits rendered text into visual lines (measured after fonts load,
 * so wrap points match natural flow) and reveals each line from
 * behind an overflow mask on scroll. Once the reveal finishes the
 * plain text is restored, so the heading reflows naturally on
 * resize; before that, a resize re-measures the lines.
 */
function splitLines(el: HTMLElement): HTMLElement[] {
  const words = (el.textContent ?? "").trim().split(/\s+/);
  el.textContent = "";
  const spans = words.map((w, idx) => {
    if (idx > 0) el.appendChild(document.createTextNode(" "));
    const s = document.createElement("span");
    s.textContent = w;
    el.appendChild(s);
    return s;
  });

  const lines: HTMLSpanElement[][] = [];
  let lastTop: number | null = null;
  spans.forEach((s) => {
    const top = s.offsetTop;
    if (top !== lastTop) {
      lines.push([]);
      lastTop = top;
    }
    lines[lines.length - 1]?.push(s);
  });

  el.textContent = "";
  return lines.map((lineWords) => {
    const line = document.createElement("span");
    line.className = "split-line";
    const inner = document.createElement("span");
    inner.className = "split-line__inner";
    inner.textContent = lineWords.map((s) => s.textContent).join(" ");
    line.appendChild(inner);
    el.appendChild(line);
    return inner;
  });
}

type SplitHeadingProps = {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  children: string;
};

export default function SplitHeading({
  as = "h2",
  className,
  children,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const original = children;
    let ctx: gsap.Context | undefined;
    let cancelled = false;
    let revealed = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const build = () => {
      if (cancelled || !el.isConnected) return;
      ctx?.revert();
      el.textContent = original;
      const inners = splitLines(el);
      ctx = gsap.context(() => {
        gsap.from(inners, {
          yPercent: 115,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 85%" },
          onComplete: () => {
            revealed = true;
            // hand the heading back to the browser so it reflows freely
            el.textContent = original;
          },
        });
      }, el);
    };

    const onResize = () => {
      if (revealed || cancelled) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        ScrollTrigger.refresh();
      }, 200);
    };

    document.fonts.ready.then(() => {
      if (!cancelled) build();
    });
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      ctx?.revert();
      el.textContent = original;
    };
  }, [children]);

  // Safe: `as` is constrained to intrinsic DOM tags, which never read refs during render.
  // eslint-disable-next-line react-hooks/refs
  return createElement(as, { ref, className }, children);
}

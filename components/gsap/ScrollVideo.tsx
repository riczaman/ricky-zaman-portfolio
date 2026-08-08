"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollVideoProps = {
  src: string;
  poster: string;
  /** extra scroll distance while pinned, as a multiple of viewport height */
  pinLength?: number;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Wallow-style scroll scrub: the section pins and the video's
 * currentTime is driven by scroll progress, so the footage plays
 * frame-by-frame under the reader's thumb. The source must be
 * encoded all-intra (every frame a keyframe) for smooth seeking.
 * Reduced motion: no pin, the video simply autoplays muted.
 */
export default function ScrollVideo({
  src,
  poster,
  pinLength = 1.4,
  className,
  children,
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      video.loop = true;
      video.play().catch(() => {});
      return;
    }

    let ctx: gsap.Context | undefined;

    const setup = () => {
      if (ctx) return;
      ctx = gsap.context(() => {
        // scrub scroll progress into the video timeline
        gsap.fromTo(
          video,
          { currentTime: 0 },
          {
            currentTime: Math.max(video.duration - 0.05, 0),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * pinLength}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );

        // the overlay content drifts up and fades as the flight ends
        const content = section.querySelector("[data-scrollvideo-content]");
        if (content) {
          gsap.to(content, {
            yPercent: -12,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: () => `+=${window.innerHeight * pinLength * 0.55}`,
              end: () => `+=${window.innerHeight * pinLength * 0.45}`,
              scrub: true,
            },
          });
        }
      }, section);
    };

    if (video.readyState >= 1) {
      setup();
    } else {
      video.addEventListener("loadedmetadata", setup, { once: true });
    }

    return () => {
      video.removeEventListener("loadedmetadata", setup);
      ctx?.revert();
    };
  }, [pinLength]);

  return (
    <section ref={sectionRef} className={`relative overflow-hidden ${className ?? ""}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {children}
    </section>
  );
}

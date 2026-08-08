"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export type AvatarRole = "plain" | "manager" | "developer" | "medical";

/*
  Four hand-illustrated outfits, each pre-aligned on a shared 974x1341
  canvas so the head sits at exactly the same place in all of them. That
  alignment is what makes the crossfade read as one person changing
  clothes instead of four separate pictures.

  Gaze: dahbiahmed.com does this with 9 pre-rendered head poses plus
  3-frame transition sprites. With a single render per outfit the closest
  faithful equivalent is a perspective turn driven by the cursor, with the
  figure and its shadow tracking on separate depths for parallax.
*/
const ORDER: AvatarRole[] = ["plain", "manager", "developer", "medical"];

const SRC: Record<AvatarRole, string> = {
  plain: "/images/portrait/ricky-plain.webp",
  manager: "/images/portrait/ricky-manager.webp",
  developer: "/images/portrait/ricky-developer.webp",
  medical: "/images/portrait/ricky-medical.webp",
};

const ALT: Record<AvatarRole, string> = {
  plain: "Illustration of Ricky Zaman in a bomber jacket",
  manager: "Illustration of Ricky Zaman in a suit and tie",
  developer: "Illustration of Ricky Zaman in a hoodie working on a laptop",
  medical: "Illustration of Ricky Zaman in a lab coat with a stethoscope",
};

export default function RickyAvatar({ role }: { role: AvatarRole }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prevRole = useRef<AvatarRole>("plain");

  useEffect(() => {
    const root = rootRef.current;
    const tilt = tiltRef.current;
    const glow = glowRef.current;
    if (!root || !tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // quickTo keeps the pointer handler off the React render path
    const rotX = gsap.quickTo(tilt, "rotationX", { duration: 0.75, ease: "power3" });
    const rotY = gsap.quickTo(tilt, "rotationY", { duration: 0.75, ease: "power3" });
    const moveX = gsap.quickTo(tilt, "x", { duration: 0.95, ease: "power3" });
    const moveY = gsap.quickTo(tilt, "y", { duration: 0.95, ease: "power3" });
    const glowX = glow
      ? gsap.quickTo(glow, "x", { duration: 1.3, ease: "power3" })
      : null;
    const glowY = glow
      ? gsap.quickTo(glow, "y", { duration: 1.3, ease: "power3" })
      : null;

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.32; // pivot near his face, not his chest
      const nx = gsap.utils.clamp(-1, 1, (e.clientX - cx) / (window.innerWidth / 2));
      const ny = gsap.utils.clamp(-1, 1, (e.clientY - cy) / (window.innerHeight / 2));
      rotY(nx * 15);
      rotX(ny * -9);
      moveX(nx * 16);
      moveY(ny * 7);
      // the glow lags behind and moves the other way, so the figure
      // reads as standing in front of it rather than pasted on
      glowX?.(nx * -22);
      glowY?.(ny * -12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.killTweensOf([tilt, glow]);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const from = prevRole.current;
    prevRole.current = role;
    if (from === role) return;

    const outgoing = root.querySelector<HTMLElement>(`[data-outfit="${from}"]`);
    const incoming = root.querySelector<HTMLElement>(`[data-outfit="${role}"]`);
    if (!incoming) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (outgoing) gsap.set(outgoing, { autoAlpha: 0 });
      gsap.set(incoming, { autoAlpha: 1, scale: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();
    if (outgoing) {
      tl.to(outgoing, {
        autoAlpha: 0,
        scale: 0.97,
        duration: 0.26,
        ease: "power2.in",
      });
    }
    tl.fromTo(
      incoming,
      { autoAlpha: 0, scale: 1.04, y: 10 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out(1.4)",
      },
      outgoing ? "-=0.1" : 0
    );

    return () => {
      tl.kill();
    };
  }, [role]);

  return (
    <div ref={rootRef} className="relative w-full [perspective:1300px]">
      <div
        ref={glowRef}
        className="grad-current pointer-events-none absolute inset-[12%] rounded-[50%] opacity-[0.18] blur-3xl"
        aria-hidden="true"
      />
      <div
        ref={tiltRef}
        className="relative aspect-[974/1341] w-full [transform-style:preserve-3d] will-change-transform"
      >
        {ORDER.map((r) => (
          <div
            key={r}
            data-outfit={r}
            className="absolute inset-0"
            style={
              r === "plain"
                ? undefined
                : { opacity: 0, visibility: "hidden" }
            }
          >
            <Image
              src={SRC[r]}
              alt={ALT[r]}
              fill
              priority={r === "plain"}
              sizes="(max-width: 768px) 68vw, 420px"
              className="object-contain object-bottom drop-shadow-[0_26px_44px_rgb(0_0_0_/_0.32)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

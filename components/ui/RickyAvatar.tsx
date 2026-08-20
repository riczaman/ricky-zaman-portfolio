"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export type AvatarRole = "default" | "manager" | "developer" | "medical";

/*
  Four illustrations, each pre-aligned on a shared 1000x1400 canvas so the
  head lands in the same place in all of them. That alignment is what makes
  the switch read as one person changing clothes rather than four pictures.
*/
const ORDER: AvatarRole[] = ["default", "manager", "developer", "medical"];

const ALT: Record<AvatarRole, string> = {
  default: "Illustration of Ricky Zaman in a Maple Leafs jersey",
  manager: "Illustration of Ricky Zaman in a suit",
  developer: "Illustration of Ricky Zaman in a vest and glasses",
  medical: "Illustration of Ricky Zaman in a lab coat with a stethoscope",
};

export default function RickyAvatar({ role }: { role: AvatarRole }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const prevRole = useRef<AvatarRole>("default");

  // he turns toward the cursor
  useEffect(() => {
    const root = rootRef.current;
    const tilt = tiltRef.current;
    if (!root || !tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rotX = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3" });
    const rotY = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3" });
    const moveX = gsap.quickTo(tilt, "x", { duration: 1, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.3;
      const nx = gsap.utils.clamp(-1, 1, (e.clientX - cx) / (window.innerWidth / 2));
      const ny = gsap.utils.clamp(-1, 1, (e.clientY - cy) / (window.innerHeight / 2));
      rotY(nx * 12);
      rotX(ny * -7);
      moveX(nx * 12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.killTweensOf(tilt);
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
      tl.to(outgoing, { autoAlpha: 0, scale: 0.98, duration: 0.24, ease: "power2.in" });
    }
    tl.fromTo(
      incoming,
      { autoAlpha: 0, scale: 1.03, y: 8 },
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.46, ease: "back.out(1.3)" },
      outgoing ? "-=0.08" : 0
    );

    return () => {
      tl.kill();
    };
  }, [role]);

  return (
    <div ref={rootRef} className="relative w-full [perspective:1300px]">
      <div
        ref={tiltRef}
        className="relative aspect-[1000/1400] w-full [transform-style:preserve-3d] will-change-transform"
      >
        {ORDER.map((r) => (
          <div
            key={r}
            data-outfit={r}
            className="absolute inset-0"
            style={r === "default" ? undefined : { opacity: 0, visibility: "hidden" }}
          >
            <Image
              src={`/images/portrait/role-${r}.webp`}
              alt={ALT[r]}
              fill
              priority={r === "default"}
              sizes="(max-width: 1024px) 70vw, 520px"
              className="object-contain object-bottom"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

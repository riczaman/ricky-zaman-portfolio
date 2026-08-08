"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import RickyAvatar, { type AvatarRole } from "@/components/ui/RickyAvatar";
import { RESUME_PATH } from "@/lib/constants";

type Facet = {
  id: AvatarRole;
  label: string;
  caption: string;
  cards: { title: string; line: string; value: string }[];
};

/* Two anchors per side so the copy stays balanced around the graphic.
   Cards read outward-in: left column right-aligned, right column left. */
const SLOTS = [
  "left-0 top-[9%] text-right items-end",
  "left-0 bottom-[15%] text-right items-end",
  "right-0 top-[9%] text-left items-start",
  "right-0 bottom-[15%] text-left items-start",
];

/* Each role re-labels the cards floating around him, so switching
   outfits also switches what the hero is claiming. */
const facets: Facet[] = [
  {
    id: "plain",
    label: "Ricky",
    caption: "Engineering manager, cloud and generative AI",
    cards: [
      { title: "Based in", value: "Toronto, ON", line: "Open to senior roles" },
      { title: "Experience", value: "7+ years", line: "In tech, all at TD" },
      { title: "Now", value: "Engineering Manager", line: "TD Bank" },
      { title: "Got here in", value: "4 years", line: "Developer to manager" },
    ],
  },
  {
    id: "manager",
    label: "Engineering manager",
    caption: "Leads the squads behind TD's procurement platforms",
    cards: [
      { title: "Team", value: "6 engineers", line: "Mentored and grown" },
      { title: "Retention", value: "100%", line: "Zero regretted attrition" },
      { title: "Impact", value: "$2M+", line: "Annual savings driven" },
      { title: "Recognition", value: "Two-time", line: "Legendary Award" },
    ],
  },
  {
    id: "developer",
    label: "Developer",
    caption: "Still ships the systems he asks his teams to build",
    cards: [
      { title: "Stack", value: "Full stack", line: "React, Python, C#, Azure" },
      { title: "AI", value: "Azure OpenAI", line: "GPT-4 and AI Search, in prod" },
      { title: "CI/CD", value: "300+", line: "Deploys every month" },
      { title: "Automation", value: "8,600+", line: "Manual hours cut a year" },
    ],
  },
  {
    id: "medical",
    label: "Medical professional",
    caption: "Where the zero-defect standard came from",
    cards: [
      { title: "Trained in", value: "BSc", line: "Medical Radiation Sciences" },
      { title: "Studied at", value: "U of T", line: "And York University" },
      { title: "Practised at", value: "Princess Margaret", line: "Cancer Centre" },
      { title: "Standard", value: "Zero defect", line: "Carried into every role" },
    ],
  },
];

export default function HeroSection() {
  const [role, setRole] = useState<AvatarRole>("plain");
  const ref = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const facet = facets.find((f) => f.id === role) ?? facets[0]!;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".hero-line-inner", {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.08,
          delay: 0.15,
        })
        .from(
          ".hero-fade",
          { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.07 },
          "-=0.8"
        )
        .from(
          ".hero-card",
          { autoAlpha: 0, y: 18, scale: 0.96, duration: 0.7, stagger: 0.09 },
          "-=0.6"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  // re-animate the surrounding copy whenever the role changes
  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      cards.querySelectorAll(".hero-card"),
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.07,
        overwrite: true,
      }
    );
    const cap = captionRef.current
      ? gsap.fromTo(
          captionRef.current,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }
        )
      : null;

    return () => {
      tween.kill();
      cap?.kill();
    };
  }, [role]);

  return (
    <section
      ref={ref}
      id="hero"
      className="flex min-h-[100dvh] flex-col items-center justify-center px-5 pb-16 pt-28 text-center md:px-8 md:pt-24"
    >
      <h1 className="text-[16vw] font-extrabold leading-[0.94] tracking-tight md:text-[7.5vw]">
        <span className="mask-line pb-[0.12em]">
          <span className="hero-line-inner mask-line__inner justify-center gap-[0.16em]">
            Ricky
            {/* script surname runs small for its point size, so it is
                scaled up to match the cap height of the sans */}
            <span className="font-script text-[1.28em]">Zaman</span>
          </span>
        </span>
      </h1>

      <p
        ref={captionRef}
        className="hero-fade mt-4 max-w-md text-[15px] leading-snug text-muted md:text-base"
      >
        {facet.caption}
      </p>

      {/* graphic with the copy floating around it */}
      <div className="relative mt-8 w-full max-w-5xl md:mt-6">
        <div
          ref={cardsRef}
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          {facet.cards.map((card, i) => (
            <div
              key={card.title}
              className={`hero-card absolute flex w-[228px] flex-col ${SLOTS[i]}`}
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                {card.title}
              </p>
              <p className="mt-2 text-[21px] font-bold leading-tight tracking-tight">
                {card.value}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-ink/55">
                {card.line}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto w-[54vw] max-w-[290px] sm:w-[42vw] md:max-w-[300px]">
          <RickyAvatar role={role} />
        </div>
      </div>

      {/* outfit switcher */}
      <div
        className="hero-fade mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-6"
        role="group"
        aria-label="Change what Ricky is wearing"
      >
        {facets.map((f) => {
          const isActive = f.id === role;
          return (
            <button
              key={f.id}
              onClick={() => setRole(f.id)}
              aria-pressed={isActive}
              className={`relative pb-1 text-[14px] font-semibold tracking-tight transition-colors duration-300 md:text-[15px] ${
                isActive ? "text-ink" : "text-ink/40 hover:text-ink/75"
              }`}
            >
              {f.label}
              <span
                className={`grad-current absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full transition-transform duration-400 ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* tablet gets the cards in a row; phones skip them so the
          call to action still lands above the fold */}
      <div className="mt-8 hidden w-full max-w-xl grid-cols-2 gap-x-8 gap-y-5 text-left sm:grid lg:hidden">
        {facet.cards.map((card) => (
          <div key={card.title}>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {card.title}
            </p>
            <p className="mt-1.5 text-[17px] font-bold leading-tight tracking-tight">
              {card.value}
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-ink/55">
              {card.line}
            </p>
          </div>
        ))}
      </div>

      <div className="hero-fade mt-8 flex items-center gap-7 md:mt-9">
        <a href="#projects" className="link-under text-[15px] font-semibold">
          See my work
        </a>
        <a
          href={RESUME_PATH}
          download
          className="link-under text-[15px] font-semibold text-ink/60 hover:text-ink"
        >
          Download resume
        </a>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { gsap } from "gsap";
import RickyAvatar, { type AvatarRole } from "@/components/ui/RickyAvatar";
import { RESUME_PATH } from "@/lib/constants";

type Row = { icon: LucideIcon; label: string; value: string };
type Facet = { id: AvatarRole; label: string; rows: Row[] };

/* Every value here is straight off the resume. No adjectives, no
   superlatives: the facts carry it. */
const facets: Facet[] = [
  {
    id: "default",
    label: "Ricky",
    rows: [
      { icon: MapPin, label: "Based in", value: "Toronto, ON. Open to senior roles" },
      { icon: Briefcase, label: "Now", value: "Managing Engineer, TD Bank Group" },
      { icon: TrendingUp, label: "Experience", value: "7+ years in technology" },
      { icon: Users, label: "Progression", value: "Promoted three times in five years" },
    ],
  },
  {
    id: "manager",
    label: "Engineering manager",
    rows: [
      { icon: Users, label: "Team", value: "9 engineers" },
      { icon: Briefcase, label: "Owns", value: "The procurement technology roadmap, end to end" },
      { icon: TrendingUp, label: "Shipped", value: "Intake platform in production in under 2 months" },
      { icon: ShieldCheck, label: "Recognition", value: "Two-time Legendary Award recipient" },
    ],
  },
  {
    id: "developer",
    label: "Developer",
    rows: [
      { icon: Code2, label: "Stack", value: "React, Python, C#/.NET, Azure" },
      { icon: Wrench, label: "CI/CD", value: "300+ microservice deployments a month" },
      { icon: TrendingUp, label: "Automation", value: "8,600+ hours of manual effort removed a year" },
      { icon: ShieldCheck, label: "Security", value: "70+ security and audit findings closed" },
    ],
  },
  {
    id: "medical",
    label: "Medical science",
    rows: [
      { icon: GraduationCap, label: "First degree", value: "BSc, Medical Radiation Sciences" },
      { icon: MapPin, label: "University", value: "University of Toronto, 2016" },
      { icon: GraduationCap, label: "Also", value: "BSc (Honours), Biomedical Science, York" },
      { icon: Briefcase, label: "Moved into tech", value: "2018" },
    ],
  },
];

export default function HeroSection() {
  const [role, setRole] = useState<AvatarRole>("default");
  const ref = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const facet = facets.find((f) => f.id === role) ?? facets[0]!;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".hero-line-inner", { yPercent: 110, duration: 1.1, delay: 0.1 })
        .from(".hero-fade", { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.06 }, "-=0.7");
    }, el);

    return () => ctx.revert();
  }, []);

  // rows restate themselves when the role changes
  useEffect(() => {
    const el = rowsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el.querySelectorAll("[data-row]"),
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out", stagger: 0.06, overwrite: true }
    );
    return () => {
      tween.kill();
    };
  }, [role]);

  return (
    <section
      ref={ref}
      id="hero"
      className="mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col justify-center px-5 pb-14 pt-28 md:px-8 md:pt-24"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:gap-12">
        <div className="mx-auto w-[66vw] max-w-[340px] sm:w-[46vw] lg:mx-0 lg:w-full lg:max-w-[470px]">
          <RickyAvatar role={role} />
        </div>

        <div className="text-center lg:text-left">
          <h1 className="text-[13vw] font-extrabold leading-[0.95] tracking-tight sm:text-[9vw] lg:text-[5.6vw] xl:text-[76px]">
            <span className="mask-line pb-[0.06em]">
              <span className="hero-line-inner mask-line__inner justify-center lg:justify-start">
                Ricky Zaman
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-3 text-[16px] text-ink/70 md:text-[18px]">
            Engineering manager and product owner
          </p>
          <p className="hero-fade mt-1 text-[15px] text-muted md:text-[16px]">
            Enterprise AI, cloud, and automation at a Top-5 Canadian bank
          </p>

          <div
            ref={rowsRef}
            className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-left"
          >
            {facet.rows.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  data-row
                  className="flex items-center gap-4 py-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/70">
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {row.label}
                    </span>
                    <span className="mt-0.5 block text-[15px] font-medium leading-snug">
                      {row.value}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="hero-fade mt-7 flex items-center justify-center gap-7 lg:justify-start">
            <a href="#work" className="link-under text-[15px] font-semibold">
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
        </div>
      </div>

      <div
        className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-2.5 lg:mt-12"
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
              className={`flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-colors duration-300 md:text-[14px] ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink/55 hover:border-ink/35 hover:text-ink"
              }`}
            >
              {f.label}
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

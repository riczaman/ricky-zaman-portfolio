import {
  Gauge,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { philosophyPillars } from "@/data";

const icons: Record<string, LucideIcon> = {
  Users,
  Gauge,
  Network,
  ShieldCheck,
  Sparkles,
  LineChart,
};

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden px-5 py-28 md:px-8 md:py-40"
    >
      <div
        className="grad-signal pointer-events-none absolute -left-48 bottom-10 h-[26rem] w-[26rem] rounded-full opacity-[0.06] blur-3xl"
        aria-hidden="true"
      />

      <SplitHeading className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        How I lead engineering teams.
      </SplitHeading>

      <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
        {philosophyPillars.map((pillar, i) => {
          const Icon = icons[pillar.icon];
          return (
            <Fade key={pillar.title} delay={(i % 3) * 0.06}>
              <div className="group border-t border-ink/15 pt-6">
                {Icon && (
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-ink/12 bg-card text-ink/70 transition-all duration-500 group-hover:border-cobalt/40 group-hover:text-cobalt">
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                )}
                <h3 className="text-xl font-semibold leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/60">
                  {pillar.description}
                </p>
              </div>
            </Fade>
          );
        })}
      </div>

    </section>
  );
}

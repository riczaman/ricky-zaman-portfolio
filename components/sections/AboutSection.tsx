import { BrainCircuit, Code2, HeartPulse, Users } from "lucide-react";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";

const differentiators = [
  {
    icon: HeartPulse,
    title: "Healthcare-to-engineering background",
    description:
      "Radiation therapy and pharmacy taught me precision, human-centered judgment, and zero-defect execution long before I wrote my first production line of code.",
  },
  {
    icon: Code2,
    title: "Full-stack technical credibility",
    description:
      "I still write code and review architecture. My teams trust my decisions because I've shipped the systems I'm asking them to build.",
  },
  {
    icon: BrainCircuit,
    title: "Production AI builder in regulated banking",
    description:
      "I've shipped Generative AI systems inside a regulated enterprise, where compliance, security, and auditability aren't optional.",
  },
  {
    icon: Users,
    title: "Team builder, not just a manager",
    description:
      "100% retention across my squads, with 6 engineers grown into senior-level contributors on my watch.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <div
        className="grad-current pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full opacity-[0.07] blur-3xl"
        aria-hidden="true"
      />
      <SplitHeading className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        From patient care to platform leadership.
      </SplitHeading>

      <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-0 md:mt-24 md:grid-cols-12">
        <Fade className="md:col-span-4">
          <p className="max-w-sm text-lg leading-relaxed text-ink/70">
            I started in cancer care, where a plan is either exactly right or
            it doesn&apos;t ship. I carried that standard into engineering, and
            it now shapes how my teams build AI platforms and cloud
            infrastructure for a bank.
          </p>
        </Fade>

        <div className="mt-12 md:col-span-8 md:mt-0">
          {differentiators.map((item, i) => {
            const Icon = item.icon;
            return (
              <Fade key={item.title} delay={i * 0.06}>
                <div className="group grid grid-cols-1 gap-3 border-t border-ink/12 py-8 transition-colors duration-500 md:grid-cols-2 md:gap-10">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink/12 bg-card text-ink/70 transition-all duration-500 group-hover:border-cobalt/40 group-hover:text-cobalt">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold leading-snug md:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink/60">
                    {item.description}
                  </p>
                </div>
              </Fade>
            );
          })}
        </div>
      </div>
    </section>
  );
}

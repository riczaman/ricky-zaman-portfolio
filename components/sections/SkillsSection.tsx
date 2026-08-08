import {
  Cloud,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import Fade from "@/components/gsap/Fade";
import SplitHeading from "@/components/gsap/SplitHeading";
import { skills } from "@/data";

const categories = [
  { name: "Leadership", icon: Users },
  { name: "Architecture", icon: Network },
  { name: "AI", icon: Sparkles },
  { name: "Cloud", icon: Cloud },
  { name: "Security", icon: ShieldCheck },
  { name: "Development", icon: Code2 },
  { name: "DevOps", icon: Workflow },
  { name: "Data", icon: Database },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-28 md:px-8 md:py-40">
      <SplitHeading className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        What I bring to the table.
      </SplitHeading>

      <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {categories.map((category, i) => {
          const Icon = category.icon;
          const items = skills.filter((s) => s.category === category.name);
          return (
            <Fade key={category.name} delay={(i % 4) * 0.06}>
              <div className="border-t border-ink/15 pt-5">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink/55">
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  {category.name}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill.name} className="chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Fade>
          );
        })}
      </div>
    </section>
  );
}
